'use strict';
/* ShieldCircle frontend (MVP). Mobile-first, Arabic/English, RTL/LTR. */

const I18N = {
  ar: {
    slogan: 'اسأل قبل ما تقع', signIn: 'تسجيل الدخول بـ Pi',
    demoBanner: 'وضع تجريبي: البيانات المعروضة للعرض فقط، والدفع محاكاة.',
    heroTitle: 'ده حقيقي ولا نصب؟',
    heroBody: 'ابعت أي رسالة أو رابط مشبوه، وخد حكم مخاطرة واضح من فحص آلي ومراجعين موثّقي الهوية — قبل ما تضغط أو تحوّل.',
    checkNow: 'افحص دلوقتي — مجانًا', scamOfDay: '🚨 نصبة اليوم',
    statReports: 'بلاغات قيد المراجعة', statMerchants: 'تجار موثّقون', statReviewers: 'مراجعون موثّقون',
    howTitle: 'إزاي بيشتغل؟',
    step1: 'الزق الرسالة أو الرابط أو ارفع صورة شاشة.',
    step2: 'فحص آلي فوري + مراجعة بشرية موثّقة الهوية.',
    step3: 'حكم واضح: آمن / مشبوه / نصب مؤكد، مع الأسباب.',
    step4: 'شارك بطاقة تحذير مع دائرة الأمان وفريقك.',
    checkTitle: 'فحص رسالة أو رابط', fieldText: 'نص الرسالة المشبوهة',
    fieldUrl: 'الرابط المشبوه (يُعرض كنص غير قابل للضغط)', fieldImage: 'صورة شاشة (اختياري)',
    imageHint: 'اضغط على الصورة لإخفاء الأسماء والأرقام بمربعات سوداء قبل الإرسال. الصورة لا تُرفع في هذه النسخة؛ يُرسل وصف البلاغ فقط.',
    fieldCountry: 'البلد', urgentLabel: 'فحص عاجل/عميق', submitCheck: 'ابعت للفحص',
    freeHint: 'أول فحص كل يوم مجاني. الفحص العاجل يُدفع بـ Pi فقط.',
    alertsTitle: 'تنبيهات النصب', allCountries: 'كل البلاد', allLangs: 'كل اللغات',
    merchantsTitle: 'دليل القنوات الموثّقة',
    merchantsHint: 'تحقق من قناة التاجر الرسمية قبل أي شراء. التجار يوثّقون قنواتهم باشتراك Pi ويتلقون تنبيهًا عند انتحال اسمهم.',
    reviewTitle: 'طابور المراجعة',
    reviewHint: 'للمراجعين موثّقي الهوية. التصويت مرجّح بالسمعة، والمكافأة سمعة وشارات فقط — لا وعود مالية.',
    navHome: 'الرئيسية', navCheck: 'افحص', navAlerts: 'التنبيهات', navMerchants: 'التجار', navReview: 'المراجعة',
    safe: 'آمن', suspicious: 'مشبوه', scam: 'نصب مؤكد', demo: 'بيانات تجريبية',
    preliminary: 'حكم أولي من الفحص الآلي — بانتظار تأكيد المراجعين',
    riskScore: 'درجة المخاطرة', reasons: 'الأسباب', shareCard: 'بطاقة تحذير لدائرة الأمان',
    shareBtn: 'شارك البطاقة', copied: 'اتنسخت البطاقة — الصقها لفريقك',
    verified: 'قناة موثّقة ✅', officialChannels: 'القنوات الرسمية',
    leaderboard: 'أفضل المراجعين (سمعة وشارات)', reputation: 'سمعة',
    voteSafe: 'آمن', voteSuspicious: 'مشبوه', voteScam: 'نصب', votes: 'أصوات مرجّحة',
    signedInAs: 'أهلًا', demoUser: 'مستخدم تجريبي', paymentDemo: 'دفع تجريبي (محاكاة) — لم يُخصم Pi حقيقي',
    paymentDone: 'تم دفع الفحص العاجل بـ Pi ✅', needText: 'اكتب نص الرسالة أو الرابط الأول',
    reason_lookalike_domain: 'الدومين يقلّد اسم Pi', reason_kyc_lure: 'يستخدم KYC كطُعم',
    reason_guaranteed_profit: 'وعد بربح مضمون', reason_asks_for_passphrase: 'يطلب عبارة المرور — لا تشاركها أبدًا',
    reason_urgency_pressure: 'ضغط واستعجال مصطنع', reason_previously_reported: 'اتبلّغ عنه قبل كده',
    reason_matches_verified_merchant: 'يطابق قناة تاجر موثّقة في الدليل',
    reason_keyword: 'كلمات مفتاحية مشبوهة', noReasons: 'لا علامات خطر واضحة في الفحص الآلي',
  },
  en: {
    slogan: 'Ask before you fall for it', signIn: 'Sign in with Pi',
    demoBanner: 'Demo mode: shown data is for presentation only, payments are simulated.',
    heroTitle: 'Real, or a scam?',
    heroBody: 'Send any suspicious message or link and get a clear risk verdict from automated checks plus identity-verified reviewers — before you tap or transfer.',
    checkNow: 'Check now — free', scamOfDay: '🚨 Scam of the day',
    statReports: 'Reports in review', statMerchants: 'Verified merchants', statReviewers: 'Verified reviewers',
    howTitle: 'How it works',
    step1: 'Paste the message or link, or upload a screenshot.',
    step2: 'Instant automated check + identity-verified human review.',
    step3: 'A clear verdict: Safe / Suspicious / Confirmed scam, with reasons.',
    step4: 'Share a warning card with your security circle and team.',
    checkTitle: 'Check a message or link', fieldText: 'Suspicious message text',
    fieldUrl: 'Suspicious link (shown as non-clickable text)', fieldImage: 'Screenshot (optional)',
    imageHint: 'Tap the image to black out names and numbers before sending. The image is not uploaded in this version; only the report text is sent.',
    fieldCountry: 'Country', urgentLabel: 'Urgent / deep check', submitCheck: 'Send for checking',
    freeHint: 'First check each day is free. Urgent checks are paid in Pi only.',
    alertsTitle: 'Scam alerts', allCountries: 'All countries', allLangs: 'All languages',
    merchantsTitle: 'Verified channels directory',
    merchantsHint: 'Verify a merchant\u2019s official channel before buying. Merchants verify channels with a Pi subscription and get impersonation alerts.',
    reviewTitle: 'Review queue',
    reviewHint: 'For identity-verified reviewers. Votes are reputation-weighted; rewards are reputation and badges only — no financial promises.',
    navHome: 'Home', navCheck: 'Check', navAlerts: 'Alerts', navMerchants: 'Merchants', navReview: 'Review',
    safe: 'Safe', suspicious: 'Suspicious', scam: 'Confirmed scam', demo: 'Demo data',
    preliminary: 'Preliminary automated verdict — awaiting reviewer confirmation',
    riskScore: 'Risk score', reasons: 'Reasons', shareCard: 'Warning card for your security circle',
    shareBtn: 'Share card', copied: 'Card copied — paste it to your team',
    verified: 'Verified channel ✅', officialChannels: 'Official channels',
    leaderboard: 'Top reviewers (reputation & badges)', reputation: 'reputation',
    voteSafe: 'Safe', voteSuspicious: 'Suspicious', voteScam: 'Scam', votes: 'weighted votes',
    signedInAs: 'Hi', demoUser: 'demo user', paymentDemo: 'Demo payment (simulated) — no real Pi charged',
    paymentDone: 'Urgent check paid in Pi ✅', needText: 'Enter the message text or link first',
    reason_lookalike_domain: 'Domain imitates Pi', reason_kyc_lure: 'Uses KYC as bait',
    reason_guaranteed_profit: 'Guaranteed-profit promise', reason_asks_for_passphrase: 'Asks for your passphrase — never share it',
    reason_urgency_pressure: 'Artificial urgency pressure', reason_previously_reported: 'Reported before',
    reason_matches_verified_merchant: 'Matches a verified merchant channel in the directory',
    reason_keyword: 'Suspicious keywords', noReasons: 'No clear danger signs in the automated check',
  },
};

const state = {
  lang: localStorage.getItem('sc-lang') || 'ar',
  config: { demoMode: true, sandbox: true, urgentCheckPricePi: 0.1 },
  user: null, piReady: false, alerts: [], merchants: [], reviewers: [], reports: [],
};
const t = key => (I18N[state.lang][key] || I18N.en[key] || key);
const $ = sel => document.querySelector(sel);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function toast(msg) {
  const el = $('#toast'); el.textContent = msg; el.hidden = false;
  setTimeout(() => { el.hidden = true; }, 3500);
}

function applyLang() {
  document.documentElement.lang = state.lang;
  document.documentElement.dir = state.lang === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
  $('#langToggle').textContent = state.lang === 'ar' ? 'EN' : 'عربي';
  localStorage.setItem('sc-lang', state.lang);
  renderAll();
}

function go(screen) {
  document.querySelectorAll('.screen').forEach(s => { s.hidden = s.dataset.screen !== screen; });
  document.querySelectorAll('.tabbar button').forEach(b =>
    b.classList.toggle('active', b.dataset.go === screen));
  window.scrollTo(0, 0);
}
document.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => go(b.dataset.go)));
$('#langToggle').addEventListener('click', () => {
  state.lang = state.lang === 'ar' ? 'en' : 'ar'; applyLang();
});

/* ---------------- Pi SDK integration ----------------
 * The app runs inside Pi Browser. The SDK script is included in index.html
 * (Pi Browser does not inject window.Pi). Sandbox flag comes from the server
 * config (PI_SANDBOX env) so production is a config switch, not a code edit.
 * Outside Pi Browser / without server keys, demo mode keeps the app usable. */

const API_BASE = (window.SHIELDCIRCLE_API_BASE || '').replace(/\/$/, '');

/* Static-hosting fallback (e.g. GitHub Pages with no backend deployed yet):
 * the app stays fully demoable with embedded, clearly-labeled demo data.
 * Real Pi Auth/Payments always require the separate backend. */
const DEMO_FALLBACK = {
  '/api/config': { demoMode: true, sandbox: true, urgentCheckPricePi: 0.1 },
  '/api/alerts': { demo: true, alerts: [
    { id: 'a1', demo: true, country: 'EG', language: 'ar', date: '2026-12-13', level: 'scam',
      titleAr: 'صفحة KYC مزيفة منتشرة في مصر', titleEn: 'Fake KYC page spreading in Egypt',
      bodyAr: 'رسائل تطلب «تفعيل KYC» من رابط خارجي. Pi لا تطلب KYC عبر روابط في الرسائل.',
      bodyEn: 'Messages ask you to "activate KYC" via an external link. Pi never asks for KYC through links in messages.' },
    { id: 'a3', demo: true, country: 'NG', language: 'en', date: '2026-12-12', level: 'scam',
      titleAr: 'منصة تحويل وهمية تستهدف نيجيريا', titleEn: 'Fake cash-out platform targeting Nigeria',
      bodyAr: 'موقع يطلب عبارة المرور لتحويل Pi. لا تشارك عبارة المرور أبدًا.',
      bodyEn: 'A site asks for your passphrase to cash out Pi. Never share your passphrase.' },
  ] },
  '/api/merchants': { demo: true, merchants: [
    { id: 'm1', name: 'Cairo Pi Market', country: 'EG', category: 'Groceries', verified: true, demo: true,
      channels: ['shieldcircle.example/merchant/cairo-pi-market'] },
    { id: 'm2', name: 'Riyadh Tech Corner', country: 'SA', category: 'Electronics', verified: true, demo: true,
      channels: ['shieldcircle.example/merchant/riyadh-tech-corner'] },
  ] },
  '/api/reviewers': { demo: true, reviewers: [
    { username: 'demo_reviewer_amina', country: 'EG', reputation: 482, badge: 'Guardian', demo: true },
    { username: 'demo_reviewer_omar', country: 'SA', reputation: 391, badge: 'Sentinel', demo: true },
  ] },
  '/api/reports': { reports: [
    { id: 'r-demo-1', demo: true, country: 'EG', language: 'ar',
      text: 'فعّل KYC من الرابط ده قبل ما حسابك يتقفل النهاردة', url: 'pi-kyc-verify.example.net',
      autoScore: 86, tally: { totals: { safe: 0, suspicious: 0, scam: 8.7 } } },
  ] },
};

function localDemoCheck(text, url) {
  const hay = `${text} ${url}`.toLowerCase();
  let score = 0; const reasons = [];
  if (/kyc|فعّل|تفعيل/.test(hay)) { score += 33; reasons.push('kyc_lure'); }
  if (/guaranteed|double|ضاعف|ربح مضمون/.test(hay)) { score += 48; reasons.push('guaranteed_profit'); }
  if (/passphrase|seed phrase|عبارة المرور/.test(hay)) { score += 53; reasons.push('asks_for_passphrase'); }
  if (/pi[-.]?(kyc|verify|free|bonus|claim|wallet|activate)/i.test(url)) { score += 30; reasons.push('lookalike_domain'); }
  score = Math.min(100, score);
  return { score, reasons, verdict: score >= 65 ? 'scam' : score >= 35 ? 'suspicious' : 'safe' };
}

async function api(path, options = {}) {
  try {
    const res = await fetch(API_BASE + path, {
      headers: { 'Content-Type': 'application/json' }, ...options,
    });
    if (!res.ok) throw new Error(`API ${res.status}`);
    return await res.json();
  } catch (e) {
    // No backend reachable (static hosting): serve labeled demo behavior.
    if (DEMO_FALLBACK[path]) return structuredClone(DEMO_FALLBACK[path]);
    const body = options.body ? JSON.parse(options.body) : {};
    if (path === '/api/reports') {
      const check = localDemoCheck(body.text || '', body.url || '');
      return { report: { id: 'demo-report', text: body.text || '', url: body.url || '' },
        preliminaryVerdict: check.verdict, check };
    }
    if (path === '/api/auth/verify') return { demo: true, user: { username: 'demo_pioneer', uid: 'demo-uid' } };
    if (path.startsWith('/api/payments/')) return { status: 'completed', demo: true };
    if (path.includes('/vote')) return { tally: { totals: { safe: 0, suspicious: 0, scam: 1 } } };
    throw e;
  }
}

function onIncompletePaymentFound(payment) {
  // Finish any payment the SDK reports as incomplete (server ops are idempotent).
  const paymentId = payment && payment.identifier;
  if (!paymentId) return;
  api('/api/payments/complete', {
    method: 'POST',
    body: JSON.stringify({ paymentId, txid: payment.transaction && payment.transaction.txid }),
  }).catch(() => {});
}

async function initPi() {
  try {
    state.config = await api('/api/config');
  } catch { /* keep demo defaults */ }
  $('#demoBanner').hidden = !state.config.demoMode;
  $('#urgentPrice').textContent = `${state.config.urgentCheckPricePi} Pi`;

  if (window.Pi && typeof window.Pi.init === 'function') {
    try {
      window.Pi.init({ version: '2.0', sandbox: state.config.sandbox });
      state.piReady = true;
    } catch { state.piReady = false; }
  }
}

async function signIn() {
  if (state.piReady && !state.config.demoMode) {
    try {
      const auth = await window.Pi.authenticate(['username', 'payments'], onIncompletePaymentFound);
      const verified = await api('/api/auth/verify', {
        method: 'POST', body: JSON.stringify({ accessToken: auth.accessToken }),
      });
      state.user = verified.user;
    } catch {
      toast(state.lang === 'ar' ? 'تعذّر تسجيل الدخول بـ Pi — جرّب من Pi Browser' : 'Pi sign-in failed — try inside Pi Browser');
      return;
    }
  } else {
    const verified = await api('/api/auth/verify', { method: 'POST', body: '{}' });
    state.user = verified.user;
  }
  $('#authBtn').textContent = `${t('signedInAs')} ${state.user.username}${state.config.demoMode ? ` (${t('demoUser')})` : ''}`;
}

/** Urgent-check payment: real U2A via Pi SDK, or clearly-labeled demo simulation. */
function payUrgentCheck(reportId) {
  return new Promise(resolve => {
    if (!state.piReady || state.config.demoMode) {
      const paymentId = `demo-${Date.now()}`;
      api('/api/payments/approve', { method: 'POST', body: JSON.stringify({ paymentId }) })
        .then(() => api('/api/payments/complete', {
          method: 'POST', body: JSON.stringify({ paymentId, txid: 'demo-txid' }),
        }))
        .then(() => { toast(t('paymentDemo')); resolve(true); })
        .catch(() => resolve(false));
      return;
    }
    window.Pi.createPayment(
      {
        amount: state.config.urgentCheckPricePi,
        memo: 'ShieldCircle urgent check',
        metadata: { reportId, kind: 'urgent_check' },
      },
      {
        onReadyForServerApproval: paymentId =>
          api('/api/payments/approve', { method: 'POST', body: JSON.stringify({ paymentId }) }).catch(() => {}),
        onReadyForServerCompletion: (paymentId, txid) =>
          api('/api/payments/complete', { method: 'POST', body: JSON.stringify({ paymentId, txid }) })
            .then(() => { toast(t('paymentDone')); resolve(true); })
            .catch(() => resolve(false)),
        onCancel: () => resolve(false),
        onError: () => resolve(false),
      },
    );
  });
}

/* ---------------- Rendering ---------------- */

function verdictBadge(level) {
  return `<span class="badge badge-${level}">${t(level)}</span>`;
}
function demoBadge(item) {
  return item && item.demo ? ` <span class="badge badge-demo">${t('demo')}</span>` : '';
}
function reasonText(code) {
  if (code.startsWith('keyword:')) return t('reason_keyword');
  return t(`reason_${code}`) || code;
}

function renderHome() {
  const first = state.alerts[0];
  $('#scamOfDay').innerHTML = first ? `
    <h3>${t('scamOfDay')}${demoBadge(first)}</h3>
    <p><strong>${esc(state.lang === 'ar' ? first.titleAr : first.titleEn)}</strong> ${verdictBadge(first.level)}</p>
    <p>${esc(state.lang === 'ar' ? first.bodyAr : first.bodyEn)}</p>` : '';
  $('#statReports').textContent = state.reports.length;
  $('#statMerchants').textContent = state.merchants.length;
  $('#statReviewers').textContent = state.reviewers.length;
}

function renderAlerts() {
  const country = $('#alertCountry').value;
  const language = $('#alertLang').value;
  const list = state.alerts.filter(a =>
    (!country || a.country === country) && (!language || a.language === language));
  $('#alertsList').innerHTML = list.map(a => `
    <article class="card">
      <h3>${esc(state.lang === 'ar' ? a.titleAr : a.titleEn)}${demoBadge(a)}</h3>
      <p>${verdictBadge(a.level)} <small>${esc(a.country)} · ${esc(a.date)}</small></p>
      <p>${esc(state.lang === 'ar' ? a.bodyAr : a.bodyEn)}</p>
    </article>`).join('') || `<p class="hint">—</p>`;
}

function renderMerchants() {
  $('#merchantsList').innerHTML = state.merchants.map(m => `
    <article class="card">
      <h3>${esc(m.name)}${demoBadge(m)}</h3>
      <p>${t('verified')} · ${esc(m.country)} · ${esc(m.category)}</p>
      <p><strong>${t('officialChannels')}:</strong></p>
      ${m.channels.map(c => `<p class="mono">${esc(c)}</p>`).join('')}
    </article>`).join('');
}

function renderReview() {
  $('#leaderboard').innerHTML = `<div class="card"><h3>${t('leaderboard')}</h3>` +
    state.reviewers.map(r => `
      <div class="leader"><span>🏅 ${esc(r.username)} (${esc(r.country)})</span>
      <span>${r.reputation} ${t('reputation')} · ${esc(r.badge)}</span></div>`).join('') + '</div>';

  $('#reviewList').innerHTML = state.reports.map(r => {
    const totals = (r.tally && r.tally.totals) || { safe: 0, suspicious: 0, scam: 0 };
    return `<article class="card">
      <p>${esc(r.text)}${demoBadge(r)}</p>
      ${r.url ? `<p class="mono">${esc(r.url)}</p>` : ''}
      <p><small>${esc(r.country)} · ${t('riskScore')}: ${r.autoScore}/100 ·
        ${t('votes')}: ✅ ${totals.safe.toFixed(1)} · ⚠️ ${totals.suspicious.toFixed(1)} · 🚨 ${totals.scam.toFixed(1)}</small></p>
      <div class="vote-row">
        <button data-vote="safe" data-id="${r.id}">✅ ${t('voteSafe')}</button>
        <button data-vote="suspicious" data-id="${r.id}">⚠️ ${t('voteSuspicious')}</button>
        <button data-vote="scam" data-id="${r.id}">🚨 ${t('voteScam')}</button>
      </div>
    </article>`;
  }).join('');

  document.querySelectorAll('[data-vote]').forEach(btn =>
    btn.addEventListener('click', async () => {
      const reputation = state.reviewers[0] ? state.reviewers[0].reputation : 100;
      await api(`/api/review/${btn.dataset.id}/vote`, {
        method: 'POST',
        body: JSON.stringify({ verdict: btn.dataset.vote, reputation, reason: 'reviewed in app' }),
      });
      await loadData();
    }));
}

function renderAll() { renderHome(); renderAlerts(); renderMerchants(); renderReview(); }

async function loadData() {
  const [alerts, merchants, reviewers, reports] = await Promise.all([
    api('/api/alerts'), api('/api/merchants'), api('/api/reviewers'), api('/api/reports'),
  ]);
  state.alerts = alerts.alerts; state.merchants = merchants.merchants;
  state.reviewers = reviewers.reviewers; state.reports = reports.reports;
  renderAll();
}

/* ---------------- Report flow ---------------- */

let hasImage = false;
$('#fImage').addEventListener('change', e => {
  const file = e.target.files[0];
  hasImage = Boolean(file);
  if (!file) { $('#imageWrap').hidden = true; return; }
  $('#imagePreview').src = URL.createObjectURL(file);
  $('#redactLayer').innerHTML = '';
  $('#imageWrap').hidden = false;
});
$('#redactLayer').addEventListener('click', e => {
  const rect = e.currentTarget.getBoundingClientRect();
  const box = document.createElement('div');
  box.className = 'redact-box';
  box.style.left = `${e.clientX - rect.left}px`;
  box.style.top = `${e.clientY - rect.top}px`;
  e.currentTarget.appendChild(box);
});

$('#reportForm').addEventListener('submit', async e => {
  e.preventDefault();
  const text = $('#fText').value.trim();
  const url = $('#fUrl').value.trim();
  if (!text && !url) { toast(t('needText')); return; }
  const urgent = $('#fUrgent').checked;

  const { report, preliminaryVerdict, check } = await api('/api/reports', {
    method: 'POST',
    body: JSON.stringify({
      text, url, hasImage, urgent,
      country: $('#fCountry').value, language: state.lang,
    }),
  });

  if (urgent) await payUrgentCheck(report.id);

  const reasons = check.reasons.length
    ? check.reasons.map(r => `<li>${esc(reasonText(r))}</li>`).join('')
    : `<li>${t('noReasons')}</li>`;
  const shareText = `🛡️ ShieldCircle: ${t(preliminaryVerdict)} (${check.score}/100)\n` +
    `${report.text || report.url}\n${t('slogan')}`;

  $('#verdictBox').innerHTML = `
    <div class="verdict verdict-${preliminaryVerdict}">
      <h2>${t(preliminaryVerdict)} · ${t('riskScore')} ${check.score}/100</h2>
      <p>${t('preliminary')}</p>
      <p><strong>${t('reasons')}:</strong></p><ul>${reasons}</ul>
      ${report.url ? `<p class="mono">${esc(report.url)}</p>` : ''}
    </div>
    <div class="share-card">
      <strong>${t('shareCard')}</strong>
      <p>${esc(shareText).replace(/\n/g, '<br>')}</p>
      <button class="btn" id="shareBtn" type="button">${t('shareBtn')}</button>
    </div>`;

  $('#shareBtn').addEventListener('click', async () => {
    if (navigator.share) { try { await navigator.share({ text: shareText }); return; } catch { /* fall through */ } }
    await navigator.clipboard.writeText(shareText).catch(() => {});
    toast(t('copied'));
  });

  await loadData();
  $('#verdictBox').scrollIntoView({ behavior: 'smooth' });
});

$('#alertCountry').addEventListener('change', renderAlerts);
$('#alertLang').addEventListener('change', renderAlerts);
$('#authBtn').addEventListener('click', signIn);

/* ---------------- Boot ---------------- */
(async () => {
  await initPi();
  applyLang();
  await loadData().catch(() => {});
})();
