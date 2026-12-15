'use strict';
/**
 * ShieldCircle backend (MVP).
 * Zero external dependencies: Node >= 18 built-in http + fetch.
 *
 * Pi integration:
 *  - Identity is verified server-side via GET https://api.minepi.com/v2/me
 *    using the access token returned by Pi.authenticate on the client.
 *  - User-to-App payments are approved/completed via the Platform API with
 *    the server API key from the PI_API_KEY environment variable ONLY.
 *  - Approve/complete are idempotent: repeated callbacks return the stored
 *    state and the paid feature is granted exactly once.
 *  - Before approving/completing, the payment is fetched from Pi and its
 *    amount/direction/metadata are verified server-side, so a tampered
 *    client cannot get the urgent check for less than the set price.
 *  - When PI_API_KEY is unset, everything runs in clearly-labeled demo mode.
 * No A2U (app-to-user) payouts are used anywhere.
 */
const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const PUBLIC_DIR = path.join(__dirname, '..', 'frontend');
const PI_API_BASE = 'https://api.minepi.com/v2';

const config = {
  port: Number(process.env.PORT || 3000),
  piApiKey: process.env.PI_API_KEY || '',
  sandbox: String(process.env.PI_SANDBOX ?? 'true').toLowerCase() !== 'false',
  urgentCheckPricePi: Number(process.env.URGENT_CHECK_PRICE_PI || 0.1),
};
const demoMode = () => !config.piApiKey;

/* ---------------- Demo seed data (clearly labeled) ---------------- */

const DEMO_MERCHANTS = [
  { id: 'm1', name: 'Cairo Pi Market', country: 'EG', category: 'Groceries', verified: true, demo: true,
    channels: ['shieldcircle.example/merchant/cairo-pi-market', '@cairopimarket (official)'], since: '2026-12-01' },
  { id: 'm2', name: 'Riyadh Tech Corner', country: 'SA', category: 'Electronics', verified: true, demo: true,
    channels: ['shieldcircle.example/merchant/riyadh-tech-corner'], since: '2026-11-20' },
  { id: 'm3', name: 'Lagos Fresh Foods', country: 'NG', category: 'Food', verified: true, demo: true,
    channels: ['shieldcircle.example/merchant/lagos-fresh-foods'], since: '2026-11-28' },
  { id: 'm4', name: 'Mumbai Mobile Hub', country: 'IN', category: 'Phones & repair', verified: true, demo: true,
    channels: ['shieldcircle.example/merchant/mumbai-mobile-hub'], since: '2026-12-05' },
];

const DEMO_ALERTS = [
  { id: 'a1', demo: true, country: 'EG', language: 'ar', date: '2026-12-13', level: 'scam',
    titleAr: 'صفحة KYC مزيفة منتشرة في مصر', titleEn: 'Fake KYC page spreading in Egypt',
    bodyAr: 'رسائل تطلب «تفعيل KYC» من رابط خارجي قبل إغلاق الحساب. Pi لا تطلب KYC عبر روابط في الرسائل.',
    bodyEn: 'Messages ask you to "activate KYC" via an external link before your account closes. Pi never asks for KYC through links in messages.' },
  { id: 'a2', demo: true, country: 'SA', language: 'ar', date: '2026-12-12', level: 'suspicious',
    titleAr: 'عرض «ضاعف عملاتك» في مجموعات سعودية', titleEn: '"Double your Pi" offer in Saudi groups',
    bodyAr: 'حسابات تعد بمضاعفة Pi مقابل تحويل أول. أي وعد بربح مضمون علامة نصب.',
    bodyEn: 'Accounts promise to double your Pi after a first transfer. Any guaranteed-profit promise is a scam sign.' },
  { id: 'a3', demo: true, country: 'NG', language: 'en', date: '2026-12-12', level: 'scam',
    titleAr: 'منصة تحويل وهمية تستهدف نيجيريا', titleEn: 'Fake cash-out platform targeting Nigeria',
    bodyAr: 'موقع يطلب عبارة المرور (passphrase) لتحويل Pi إلى نقد. لا تشارك عبارة المرور أبدًا.',
    bodyEn: 'A site asks for your passphrase to cash out Pi. Never share your passphrase with anyone.' },
  { id: 'a4', demo: true, country: 'IN', language: 'en', date: '2026-12-11', level: 'suspicious',
    titleAr: 'انتحال اسم متجر معروف في الهند', titleEn: 'Impersonation of a known store in India',
    bodyAr: 'حساب يقلد اسم متجر موثّق ويطلب الدفع لمحفظة مختلفة. تحقق من القنوات الرسمية في الدليل.',
    bodyEn: 'An account copies a verified store name and asks for payment to a different wallet. Check official channels in the directory.' },
];

const DEMO_REVIEWERS = [
  { username: 'demo_reviewer_amina', country: 'EG', reputation: 482, badge: 'Guardian', demo: true },
  { username: 'demo_reviewer_omar', country: 'SA', reputation: 391, badge: 'Sentinel', demo: true },
  { username: 'demo_reviewer_chidi', country: 'NG', reputation: 355, badge: 'Sentinel', demo: true },
  { username: 'demo_reviewer_priya', country: 'IN', reputation: 298, badge: 'Watcher', demo: true },
];

/* ---------------- In-memory store (MVP; swap for PostgreSQL) ---------------- */

const store = {
  reports: [
    { id: 'r-demo-1', demo: true, country: 'EG', language: 'ar', createdAt: '2026-12-13T08:00:00Z',
      text: 'فعّل KYC من الرابط ده قبل ما حسابك يتقفل النهاردة', url: 'pi-kyc-verify.example.net',
      status: 'in_review', autoScore: 86, autoReasons: ['lookalike_domain', 'urgency_pressure', 'kyc_lure'],
      votes: [ { verdict: 'scam', weight: 4.8, reason: 'Domain imitates Pi and pressures with a deadline.' },
               { verdict: 'scam', weight: 3.9, reason: 'Same text reported 14 times this week.' } ] },
    { id: 'r-demo-2', demo: true, country: 'NG', language: 'en', createdAt: '2026-12-13T06:30:00Z',
      text: 'Send 10 Pi and receive 20 Pi back within one hour, guaranteed.', url: '',
      status: 'in_review', autoScore: 78, autoReasons: ['guaranteed_profit', 'send_first'],
      votes: [ { verdict: 'scam', weight: 3.6, reason: 'Guaranteed doubling is a classic scam pattern.' } ] },
    { id: 'r-demo-3', demo: true, country: 'SA', language: 'ar', createdAt: '2026-12-12T19:10:00Z',
      text: 'خصم 20% عند الدفع بـ Pi في متجرنا هذا الأسبوع', url: 'shieldcircle.example/merchant/riyadh-tech-corner',
      status: 'in_review', autoScore: 12, autoReasons: ['matches_verified_merchant'],
      votes: [ { verdict: 'safe', weight: 3.9, reason: 'Channel matches the verified merchant directory.' } ] },
  ],
  payments: new Map(), // paymentId -> {status, txid, granted, amount, metadata}
};

/* ---------------- Safety helpers ---------------- */

/** Redact emails, phone-like numbers and long digit runs before display/storage. */
function redact(text) {
  if (!text) return '';
  return String(text)
    .replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi, '[email hidden]')
    .replace(/\+?\d[\d\s-]{7,}\d/g, '[number hidden]')
    .replace(/\b\d{6,}\b/g, '[number hidden]');
}

const SCAM_KEYWORDS = [
  'kyc', 'passphrase', 'seed phrase', 'guaranteed', 'double your', 'free pi',
  'verify now', 'account will be closed', 'send first', 'activate your wallet',
  'فعّل', 'تفعيل', 'ضاعف', 'ربح مضمون', 'عبارة المرور', 'سيتم إغلاق حسابك', 'حوّل أولًا',
];
const LOOKALIKE_PATTERNS = [
  /pi[-.]?(kyc|verify|free|bonus|claim|wallet|activate)/i,
  /(minepi|pinetwork|pi-network)[-.](?!com\b)[a-z]/i,
  /\b(bit\.ly|tinyurl|t\.me\/\+|wa\.me\/\d{6,})/i,
];

/** Automated first-pass risk check. Returns score 0-100 and reason codes. */
function automatedCheck({ text = '', url = '' }) {
  const reasons = [];
  let score = 0;
  const haystack = `${text} ${url}`.toLowerCase();

  const merchantHit = DEMO_MERCHANTS.some(m => url && m.channels.some(c => url.includes(c.split(' ')[0])));
  if (merchantHit) { reasons.push('matches_verified_merchant'); score -= 30; }

  for (const kw of SCAM_KEYWORDS) {
    if (haystack.includes(kw.toLowerCase())) { score += 18; reasons.push(`keyword:${kw}`); }
  }
  if (/kyc|فعّل|تفعيل/.test(haystack)) { score += 15; reasons.push('kyc_lure'); }
  if (/guaranteed|double|ضاعف|ربح مضمون/.test(haystack)) { score += 30; reasons.push('guaranteed_profit'); }
  if (/passphrase|seed phrase|عبارة المرور/.test(haystack)) { score += 35; reasons.push('asks_for_passphrase'); }
  if (/closed|urgent|today only|النهاردة|قبل ما/.test(haystack)) reasons.push('urgency_pressure');
  if (/\bsend\b[^.]{0,30}\bpi\b|حوّل[^.]{0,30}pi/i.test(haystack)) { score += 20; reasons.push('send_first'); }
  for (const pat of LOOKALIKE_PATTERNS) {
    if (url && pat.test(url)) { score += 30; reasons.push('lookalike_domain'); break; }
  }
  const known = store.reports.some(r => r.url && url && r.url === url);
  if (known) { score += 25; reasons.push('previously_reported'); }

  score = Math.max(0, Math.min(100, score));
  const verdict = score >= 65 ? 'scam' : score >= 35 ? 'suspicious' : 'safe';
  return { score, verdict, reasons: [...new Set(reasons)] };
}

/** Weighted reviewer tally -> verdict. Human review required before "scam" is final. */
function tallyVotes(report) {
  const totals = { safe: 0, suspicious: 0, scam: 0 };
  for (const v of report.votes) totals[v.verdict] = (totals[v.verdict] || 0) + v.weight;
  const top = Object.entries(totals).sort((a, b) => b[1] - a[1])[0];
  return { totals, verdict: top && top[1] > 0 ? top[0] : null };
}

/* ---------------- Pi Platform API ---------------- */

async function piApi(pathname, { method = 'GET', accessToken, body } = {}) {
  const headers = { 'Content-Type': 'application/json' };
  if (accessToken) headers.Authorization = `Bearer ${accessToken}`;
  else headers.Authorization = `Key ${config.piApiKey}`;
  const res = await fetch(`${PI_API_BASE}${pathname}`, {
    method, headers, body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw Object.assign(new Error(`Pi API ${res.status}`), { status: res.status, data });
  return data;
}

/**
 * Verify a PaymentDTO fetched from Pi (never trust client-sent amounts):
 * it must be the urgent-check U2A payment at exactly the configured price.
 */
function verifyUrgentPayment(dto, paymentId) {
  if (!dto || dto.identifier !== paymentId) return 'payment_mismatch';
  if (dto.direction && dto.direction !== 'user_to_app') return 'wrong_direction';
  if (Math.abs(Number(dto.amount) - config.urgentCheckPricePi) > 1e-9) return 'wrong_amount';
  if (!dto.metadata || dto.metadata.kind !== 'urgent_check') return 'wrong_metadata';
  if (dto.status && (dto.status.cancelled || dto.status.user_cancelled)) return 'cancelled';
  return null;
}

async function fetchAndVerifyPayment(paymentId) {
  const dto = await piApi(`/payments/${encodeURIComponent(paymentId)}`);
  const problem = verifyUrgentPayment(dto, paymentId);
  if (problem) throw Object.assign(new Error(problem), { code: problem });
  return dto;
}

/** Idempotent approve: safe to call repeatedly from SDK callbacks. */
async function approvePayment(paymentId, meta = {}) {
  let p = store.payments.get(paymentId);
  if (!p) { p = { status: 'created', txid: null, granted: false, ...meta }; store.payments.set(paymentId, p); }
  if (p.status === 'approved' || p.status === 'completed') return { ...p, paymentId, already: true };
  if (!demoMode()) { await fetchAndVerifyPayment(paymentId); await piApi(`/payments/${encodeURIComponent(paymentId)}/approve`, { method: 'POST' }); }
  p.status = 'approved';
  return { ...p, paymentId, demo: demoMode() };
}

/** Idempotent complete: grants the paid feature exactly once. */
async function completePayment(paymentId, txid) {
  let p = store.payments.get(paymentId);
  if (!p) { p = { status: 'created', txid: null, granted: false }; store.payments.set(paymentId, p); }
  if (p.status === 'completed') return { ...p, paymentId, already: true };
  if (!demoMode()) {
    await fetchAndVerifyPayment(paymentId);
    await piApi(`/payments/${encodeURIComponent(paymentId)}/complete`, { method: 'POST', body: { txid } });
  }
  p.status = 'completed';
  p.txid = txid || p.txid;
  const grantNow = !p.granted;
  p.granted = true;
  return { ...p, paymentId, grantNow, demo: demoMode() };
}

/* ---------------- HTTP layer ---------------- */

const MIME = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript',
  '.svg': 'image/svg+xml', '.json': 'application/json', '.png': 'image/png', '.webp': 'image/webp' };

function sendJson(res, status, obj) {
  const body = JSON.stringify(obj);
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(body);
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let data = '';
    req.on('data', chunk => { data += chunk; if (data.length > 1_000_000) req.destroy(); });
    req.on('end', () => { try { resolve(data ? JSON.parse(data) : {}); } catch { reject(new Error('bad json')); } });
    req.on('error', reject);
  });
}

async function handleApi(req, res, url) {
  const route = url.pathname;

  if (route === '/api/health') return sendJson(res, 200, { ok: true, demoMode: demoMode() });

  if (route === '/api/config') {
    return sendJson(res, 200, {
      demoMode: demoMode(), sandbox: config.sandbox,
      urgentCheckPricePi: config.urgentCheckPricePi,
      piSdkUrl: 'https://sdk.minepi.com/pi-sdk.js',
    });
  }

  if (route === '/api/auth/verify' && req.method === 'POST') {
    const { accessToken } = await readBody(req);
    if (!accessToken || demoMode()) {
      return sendJson(res, 200, { demo: true, user: { username: 'demo_pioneer', uid: 'demo-uid' } });
    }
    try {
      const me = await piApi('/me', { accessToken });
      return sendJson(res, 200, { demo: false, user: { username: me.username, uid: me.uid } });
    } catch (e) {
      return sendJson(res, 401, { error: 'identity_verification_failed' });
    }
  }

  if (route === '/api/alerts') {
    const country = url.searchParams.get('country');
    const language = url.searchParams.get('language');
    const alerts = DEMO_ALERTS.filter(a =>
      (!country || a.country === country) && (!language || a.language === language));
    return sendJson(res, 200, { alerts, demo: true });
  }

  if (route === '/api/merchants') return sendJson(res, 200, { merchants: DEMO_MERCHANTS, demo: true });
  if (route === '/api/reviewers') return sendJson(res, 200, { reviewers: DEMO_REVIEWERS, demo: true });

  if (route === '/api/reports' && req.method === 'GET') {
    return sendJson(res, 200, { reports: store.reports.map(r => ({ ...r, tally: tallyVotes(r) })) });
  }

  if (route === '/api/reports' && req.method === 'POST') {
    const body = await readBody(req);
    const text = redact(body.text || '');
    const suspiciousUrl = redact(body.url || '');
    if (!text && !suspiciousUrl) return sendJson(res, 400, { error: 'text_or_url_required' });
    const check = automatedCheck({ text, url: suspiciousUrl });
    const report = {
      id: `r-${crypto.randomUUID().slice(0, 8)}`, demo: demoMode(),
      country: body.country || 'EG', language: body.language || 'ar',
      createdAt: new Date().toISOString(), text, url: suspiciousUrl,
      hasImage: Boolean(body.hasImage), urgent: Boolean(body.urgent),
      status: 'in_review', autoScore: check.score, autoReasons: check.reasons, votes: [],
    };
    store.reports.unshift(report);
    return sendJson(res, 201, { report, preliminaryVerdict: check.verdict, check });
  }

  const voteMatch = route.match(/^\/api\/review\/([\w-]+)\/vote$/);
  if (voteMatch && req.method === 'POST') {
    const report = store.reports.find(r => r.id === voteMatch[1]);
    if (!report) return sendJson(res, 404, { error: 'report_not_found' });
    const { verdict, reason, reputation } = await readBody(req);
    if (!['safe', 'suspicious', 'scam'].includes(verdict)) return sendJson(res, 400, { error: 'bad_verdict' });
    // Weight grows with reputation but is capped so no single reviewer dominates.
    const weight = Math.min(5, 1 + (Number(reputation) || 0) / 100);
    report.votes.push({ verdict, weight: Math.round(weight * 10) / 10, reason: redact(reason || '') });
    const tally = tallyVotes(report);
    if (report.votes.length >= 3) report.status = 'decided';
    return sendJson(res, 200, { report, tally });
  }

  if (route === '/api/payments/approve' && req.method === 'POST') {
    const { paymentId, amount, metadata } = await readBody(req);
    if (!paymentId) return sendJson(res, 400, { error: 'payment_id_required' });
    try { return sendJson(res, 200, await approvePayment(paymentId, { amount, metadata })); }
    catch (e) { return sendJson(res, 502, { error: 'pi_approve_failed' }); }
  }

  if (route === '/api/payments/complete' && req.method === 'POST') {
    const { paymentId, txid } = await readBody(req);
    if (!paymentId) return sendJson(res, 400, { error: 'payment_id_required' });
    try { return sendJson(res, 200, await completePayment(paymentId, txid)); }
    catch (e) { return sendJson(res, 502, { error: 'pi_complete_failed' }); }
  }

  return sendJson(res, 404, { error: 'not_found' });
}

function serveStatic(req, res, url) {
  const rel = url.pathname === '/' ? 'index.html' : url.pathname.slice(1);
  const filePath = path.join(PUBLIC_DIR, rel);
  if (!filePath.startsWith(PUBLIC_DIR) || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    // SPA fallback
    const index = path.join(PUBLIC_DIR, 'index.html');
    res.writeHead(200, { 'Content-Type': MIME['.html'] });
    return res.end(fs.readFileSync(index));
  }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(filePath)] || 'application/octet-stream' });
  res.end(fs.readFileSync(filePath));
}

function createServer() {
  return http.createServer(async (req, res) => {
    const url = new URL(req.url, 'http://localhost');
    try {
      if (url.pathname.startsWith('/api/')) await handleApi(req, res, url);
      else serveStatic(req, res, url);
    } catch (e) {
      sendJson(res, 500, { error: 'server_error' });
    }
  });
}

if (require.main === module) {
  createServer().listen(config.port, () => {
    console.log(`ShieldCircle running at http://localhost:${config.port} ` +
      `(${demoMode() ? 'DEMO MODE — no PI_API_KEY set' : 'Pi API key configured'}, sandbox=${config.sandbox})`);
  });
}

module.exports = { createServer, automatedCheck, redact, tallyVotes, approvePayment, completePayment, verifyUrgentPayment, store };
