'use strict';
const { test, before, after } = require('node:test');
const assert = require('node:assert');
const { createServer, automatedCheck, redact, verifyUrgentPayment } = require('../backend/server');

let server; let base;
before(async () => {
  server = createServer();
  await new Promise(r => server.listen(0, r));
  base = `http://127.0.0.1:${server.address().port}`;
});
after(() => server.close());

const post = (path, body) => fetch(base + path, {
  method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body),
}).then(r => r.json());

test('health + config: demo mode without PI_API_KEY', async () => {
  const health = await fetch(base + '/api/health').then(r => r.json());
  assert.equal(health.ok, true);
  const cfg = await fetch(base + '/api/config').then(r => r.json());
  assert.equal(cfg.demoMode, true);
  assert.equal(cfg.sandbox, true);
  assert.match(cfg.piSdkUrl, /sdk\.minepi\.com/);
});

test('app shell serves (app-first, no landing page)', async () => {
  const html = await fetch(base + '/').then(r => r.text());
  assert.match(html, /ShieldCircle/);
  assert.match(html, /sdk\.minepi\.com\/pi-sdk\.js/);
  assert.match(html, /tabbar/);
});

test('automated check flags fake-KYC lure as scam', () => {
  const check = automatedCheck({
    text: 'فعّل KYC قبل ما حسابك يتقفل النهاردة', url: 'pi-kyc-verify.example.net',
  });
  assert.equal(check.verdict, 'scam');
  assert.ok(check.reasons.includes('lookalike_domain'));
});

test('verified merchant channel scores safe', () => {
  const check = automatedCheck({
    text: 'Weekly discount', url: 'shieldcircle.example/merchant/riyadh-tech-corner',
  });
  assert.equal(check.verdict, 'safe');
});

test('redaction hides emails and phone numbers', () => {
  const out = redact('mail me at a@b.com or +20 100 123 4567 please');
  assert.ok(!out.includes('a@b.com'));
  assert.ok(!out.includes('100'));
});

test('report flow returns preliminary verdict and stores redacted text', async () => {
  const { report, preliminaryVerdict } = await post('/api/reports', {
    text: 'Send 10 Pi, guaranteed double back. Contact x@y.com',
    url: '', country: 'NG', language: 'en',
  });
  assert.equal(preliminaryVerdict, 'scam');
  assert.ok(!report.text.includes('x@y.com'));
});

test('reviewer vote is reputation-weighted and tallied', async () => {
  const before_ = await fetch(base + '/api/reports').then(r => r.json());
  const target = before_.reports[0];
  const { tally } = await post(`/api/review/${target.id}/vote`, {
    verdict: 'scam', reputation: 482, reason: 'confirmed pattern',
  });
  assert.ok(tally.totals.scam > 0);
  assert.equal(tally.verdict, 'scam');
});

test('payment approve/complete are idempotent, grant exactly once', async () => {
  const id = 'test-payment-1';
  const a1 = await post('/api/payments/approve', { paymentId: id });
  const a2 = await post('/api/payments/approve', { paymentId: id });
  assert.equal(a1.status, 'approved');
  assert.equal(a2.already, true);
  const c1 = await post('/api/payments/complete', { paymentId: id, txid: 'tx1' });
  const c2 = await post('/api/payments/complete', { paymentId: id, txid: 'tx1' });
  assert.equal(c1.status, 'completed');
  assert.equal(c1.grantNow, true);
  assert.equal(c2.already, true);
});

test('alerts filter by country/language; demo data labeled', async () => {
  const { alerts } = await fetch(base + '/api/alerts?country=EG&language=ar').then(r => r.json());
  assert.ok(alerts.length >= 1);
  assert.ok(alerts.every(a => a.country === 'EG' && a.demo === true));
  const { merchants } = await fetch(base + '/api/merchants').then(r => r.json());
  assert.ok(merchants.every(m => m.verified && m.demo === true));
});

test('demo auth verify returns labeled demo user', async () => {
  const { demo, user } = await post('/api/auth/verify', {});
  assert.equal(demo, true);
  assert.match(user.username, /demo/);
});

test('npm start points at the real server file (localhost:3000 Sandbox)', () => {
  const fs = require('fs');
  const path = require('path');
  const pkg = require('../package.json');
  const target = pkg.scripts.start.replace(/^node\s+/, '');
  assert.ok(fs.existsSync(path.join(__dirname, '..', target)), `start target missing: ${target}`);
});

test('payment verification rejects tampered amount/direction/metadata', () => {
  const good = { identifier: 'p1', amount: 0.1, direction: 'user_to_app',
    metadata: { kind: 'urgent_check', reportId: 'r1' }, status: {} };
  assert.equal(verifyUrgentPayment(good, 'p1'), null);
  assert.equal(verifyUrgentPayment({ ...good, amount: 0.001 }, 'p1'), 'wrong_amount');
  assert.equal(verifyUrgentPayment({ ...good, direction: 'app_to_user' }, 'p1'), 'wrong_direction');
  assert.equal(verifyUrgentPayment({ ...good, metadata: {} }, 'p1'), 'wrong_metadata');
  assert.equal(verifyUrgentPayment(good, 'other'), 'payment_mismatch');
});
