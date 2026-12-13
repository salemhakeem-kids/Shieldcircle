# ShieldCircle — MVP

**Ask before you fall for it.** A community anti-scam trust layer for the Pi
ecosystem, built for the Pi Next hackathon (internal submission target
5 Jan 2027; deadline 6 Jan 2027, 10:59 Asia/Riyadh).

This is a **mobile-first app that runs inside Pi Browser** — bottom tab
navigation, app screens, no landing/marketing page. The first screen is the
app itself. A domain + HTTPS hosting are only the technical requirement to
serve the app inside Pi, prove ownership (`validation-key.txt`), and expose
verdict pages via PiNet; they are not the product's face.

Identity is independent from Pi: own name (does not start with "pi"), own
teal/emerald identity and logo, no Pi logo or official colors.

## Repository layout (GitHub-ready)

```
frontend/   Static app UI — publishable to GitHub Pages as-is.
            Set the backend URL in frontend/config.js (no secrets there).
backend/    Small Node backend for secret Pi Auth/Payments work.
            Never runs on GitHub Pages; deploy separately (any Node host).
docs/       Privacy policy + English submission drafts.
test/       Smoke tests.
.github/workflows/pages.yml   Deploys frontend/ to GitHub Pages.
.env.example                  Example env vars only — real keys never enter git.
```

GitHub setup (later, with the owner's account): create the repo, push this
folder, then Settings → Pages → Source: **GitHub Actions**. The Pages build
serves the app in demo mode until `frontend/config.js` points at a deployed
backend. Note: Pi production still needs our own HTTPS domain for
`validation-key.txt` ownership proof and PiNet — Pages is for preview/demo
hosting of the static frontend, the domain is a technical requirement, not
the product's face.

## Run locally

Requires Node.js >= 18. No dependencies to install.

```bash
npm start          # http://localhost:3000  (backend serves frontend, demo mode)
npm test           # smoke tests (node --test)
```

Without `PI_API_KEY` the app runs in **clearly-labeled demo mode**: seeded
demo reports/alerts/merchants/reviewers, demo sign-in, simulated payments.

## Environment variables

See `.env.example`. Never commit real keys; the server API key lives only in
server environment variables, never in frontend code.

| Variable | Meaning |
|---|---|
| `PORT` | HTTP port (default 3000) |
| `PI_API_KEY` | Pi Platform server API key from the Developer Portal. Empty = demo mode |
| `PI_SANDBOX` | `true` for Sandbox/Testnet, `false` for Mainnet production |
| `URGENT_CHECK_PRICE_PI` | Urgent/deep check price in Pi (U2A) |

## What's built

- Arabic/English UI with language toggle and RTL/LTR, mobile-first app shell
  (Home, Check, Alerts, Merchants, Review tabs).
- Report flow: message text / suspicious link (rendered as non-clickable
  text) / screenshot with in-app black-box redaction; emails and phone-like
  numbers auto-redacted server-side before storage/display.
- Automated first-pass check: lookalike domains, scam keywords (AR/EN),
  passphrase requests, urgency pressure, previously reported links,
  verified-merchant matching → Safe / Suspicious / Confirmed scam + reasons.
- Shareable warning card (Web Share API with clipboard fallback).
- "Scam of the day" + alert database filterable by country/language.
- Verified merchant channels directory.
- Reviewer queue with reputation-weighted voting (weight capped), reviewer
  leaderboard with reputation/badges only — no financial promises, no A2U.
- Pi SDK integration ready to activate:
  - `https://sdk.minepi.com/pi-sdk.js` included in the page;
    `Pi.init({ version: "2.0", sandbox })` with sandbox from server config.
  - `Pi.authenticate(['username', 'payments'], onIncompletePaymentFound)`;
    backend verifies identity via `GET https://api.minepi.com/v2/me`.
  - `Pi.createPayment(...)` for the urgent check; backend approves/completes
    via Platform API (`/v2/payments/:id/approve|complete`) with idempotent
    handlers and grant-exactly-once semantics.
- Drafts: `docs/privacy-policy.md`, `docs/submission-en.md` (English name,
  descriptions, demo-video outline).

## Next steps to production (not done yet — need Wessam's account/approval)

1. Choose and register a domain (must not start with "pi") + HTTPS hosting.
2. Register two apps in the Pi Developer Portal: one **Testnet**, one
   **Mainnet** (network cannot be changed after registration). Put each
   app's server API key in the host's environment variables only.
3. Set the Development URL, test end-to-end in Pi Sandbox
   (`PI_SANDBOX=true`), including a full U2A payment.
4. Production: `PI_SANDBOX=false`, set Production URL, place
   `validation-key.txt` at the domain root (keep it there), verify ownership.
5. Generate the app wallet and apply for the **Incoming Multisig Wallet**
   early — review time is outside our control. Do not depend on A2U payouts.
6. Complete a real U2A payment inside Pi Browser; apply for Mainnet listing
   (Pi-only sign-in, Pi-only transactions, minimal data — already the design).
7. PiNet integration for public verdict pages; privacy policy URL; English
   name/description, logo, preview screenshots; demo video ≤ 3 minutes;
   submit in the Developer Web Console by the internal target, 5 Jan 2027.

## Known MVP limitations

- In-memory store (reports/payments reset on restart) — move to PostgreSQL.
- Screenshots are redacted client-side and not uploaded yet; object storage
  with server-side redaction checks is a later step.
- Demo seed data must be replaced by real reports/merchants/reviewers, with
  reviewer onboarding (identity verification) and moderation/appeals tooling.
- Rate limiting, abuse controls, and audit logging to be hardened pre-launch.
