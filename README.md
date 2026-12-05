# ADR Enterprises Website & Full-Stack Backend

Official corporate website and Express backend for **ADR Enterprises** — Civil Construction, Layout Development, Electrical Infrastructure Contracting, and Electrical & Industrial Products Supply.

## Repository & Runtime

- **GitHub Repository:** `https://github.com/dmliftsescalators-glitch/adrenterprise.git`
- **Deployment Branch:** `main`
- **Required Node.js Version:** `>= 20.0.0` (verified on `v24.19.0`)
- **Package Manager:** `npm` (`package-lock.json` included)

## Tech Stack

- **Frontend:** React 19 + Vite 6 + Motion (`motion/react`) + Hugeicons (`@hugeicons/react`)
- **Backend:** Node.js + Express 5 + Nodemailer + Helmet + Express Rate Limit + dotenv

## Project Structure

- `src/` & `public/` — Approved React/Vite frontend and static media assets
- `server/` — Express full-stack backend:
  - `server/index.js` — Production & local entry file (serves API routes + Vite `dist/` bundle)
  - `server/config/` — Server-side SMTP settings (`mail.config.js`)
  - `server/routes/` — Express routes (`enquiry.routes.js`)
  - `server/controllers/` — Centralized enquiry handler (`enquiry.controller.js`)
  - `server/services/` — Nodemailer SMTP transport & delivery verification (`email.service.js`)
  - `server/templates/` — Responsive HTML & plain-text email template (`enquiryEmail.js`)
  - `server/middleware/` — Validation, rate limiters, CORS/proxy/dotfile security, error handler
  - `server/utils/` — Reference/IST metadata generator & in-memory deduplication lock
  - `server/scripts/` — Private CLI tools (`verifyMail.js`, `sendTestMail.js`, `previewEmails.js`)
- `dist/` — Generated Vite production build served by Express in production

## Local Development & CLI Scripts

1. Install dependencies cleanly from lockfile:

```bash
npm ci
```

2. Configure private local environment variables (never commit `.env`):

```bash
cp .env.example .env
```

3. Available scripts:

```bash
npm run dev          # Vite frontend dev server (port 5173, proxies /api -> 127.0.0.1:5000)
npm run dev:server   # Express backend only (node --watch server/index.js)
npm run dev:all      # Combined Vite frontend + Express backend
npm run build        # Build production frontend bundle into dist/
npm start            # Start production Express server (node server/index.js)
npm test             # Run automated API, email template, and security tests
npm run mail:verify  # Private CLI: verify SMTP host, port, TLS, and mailbox auth
npm run mail:test    # Private CLI: send one clearly marked [TEST] email to ENQUIRY_RECEIVER_EMAIL
npm run mail:preview # Private CLI: generate 6 local HTML + TXT previews in scratch/email-previews/
```

## API Endpoints

- `GET /api/health` — Returns `{ "success": true, "status": "ok" }` (HTTP `200`) without exposing secrets
- `POST /api/enquiries` — Centralized validated enquiry submission API supporting all frontend forms (`contact_enquiry`, `general_enquiry`, `product_enquiry`, `quotation_request`, `civil_enquiry`, `electrical_enquiry`, `service_enquiry`)

## Required Production Environment Variables (Hostinger)

Configure these in Hostinger's environment variable settings (never commit real secrets to GitHub and never prefix backend secrets with `VITE_`):

- `PORT` — Assigned automatically by Hostinger (`5000` fallback only if unset)
- `NODE_ENV=production`
- `TRUST_PROXY=1` — Trust Hostinger's single reverse-proxy hop (`0`/`false` for direct local sockets)
- `ALLOWED_ORIGINS=` — Leave empty for strict same-origin API requests, or set comma-separated allowed `https://` origins
- `ENABLE_HSTS=true` — Enable after production HTTPS termination is active and verified
- `ENQUIRY_RATE_LIMIT_WINDOW_MS=900000`
- `ENQUIRY_RATE_LIMIT_MAX=5`
- `ENQUIRY_HOURLY_RATE_LIMIT_MAX=15`
- `ENQUIRY_GLOBAL_HOURLY_MAX=100`
- `ENQUIRY_DEDUPE_WINDOW_MS=120000`
- `SMTP_HOST` — SMTP hostname (e.g., `smtp.hostinger.com` or `smtp.gmail.com`)
- `SMTP_PORT` — `465` (implicit TLS) or `587` (STARTTLS)
- `SMTP_SECURE` — `true` for port `465`, `false` for port `587`
- `SMTP_USER` — Authenticated sending mailbox username
- `SMTP_PASS` — Sending mailbox SMTP password / App Password
- `MAIL_FROM` — Authorized sender identity (e.g., `"ADR ENTERPRISE" <sender@domain>`)
- `ENQUIRY_RECEIVER_EMAIL` — Fixed company receiving mailbox (never client-controlled)
- `EMAIL_TEST_MODE=false` — Development test mode is ignored automatically when `NODE_ENV=production`

## Hostinger Node.js Web App Deployment Settings

Deploy as a **Node.js / Express full-stack web application** (do not deploy as a static-only Vite site, which would drop `/api/*`):

- **GitHub Repository:** `https://github.com/dmliftsescalators-glitch/adrenterprise.git`
- **Branch:** `main`
- **Root Directory:** `.`
- **Framework Preset:** Express / Node.js Web Application (custom build + start)
- **Node.js Runtime Version:** `20.x` or `22.x` (`>= 20.0.0`)
- **Package Manager:** `npm`
- **Build Command:** `npm ci && npm run build` (or `npm run build` if Hostinger runs `npm install` automatically)
- **Application Entry File:** `server/index.js`
- **Production Frontend Directory:** `dist/`
- **Startup Command:** `npm start`

> **Hostinger Outbound SMTP Note:** Verify whether your Hostinger Node.js plan allows outbound connections on port `465`/`587` to external SMTP providers (such as `smtp.gmail.com`). If external SMTP ports are blocked by the hosting firewall, use a Hostinger-hosted mailbox (`smtp.hostinger.com`) if permitted, or route via an approved HTTPS transactional email API.

## Post-Deployment Verification Checklist

1. Open the production site over `https://` and verify the homepage, navigation, animations, and product images load cleanly.
2. Open `https://[official-domain]/api/health` and confirm HTTP `200` `{ "success": true, "status": "ok" }`.
3. Open `https://[official-domain]/.env` and `/api/nonexistent` and confirm HTTP `404` JSON (not `index.html`).
4. Submit one controlled fictional enquiry through the Contact form (`#contact`) and one DG Set `kVA` enquiry.
5. Confirm HTTP `200` with `deliveryStatus: "accepted_by_mail_server"` and `Enquiry Reference: ADR-ENQ-...`.
6. Confirm actual arrival in the designated `ENQUIRY_RECEIVER_EMAIL` inbox (check Spam/Junk if needed) and verify `Reply-To`.

## Future Update & Rollback Procedure

- **Updating the Site:** Commit verified changes on `main`, push to `origin/main` (`git push origin main`), trigger Hostinger rebuild (`npm ci && npm run build`) and restart (`npm start`), then re-run `/api/health` and a test enquiry check.
- **Rollback Plan:**
  - Record the last known working commit hash before deploying (currently `6bccb30` for the static frontend).
  - If a deployment build or runtime error occurs, do **not** delete the domain or email service: revert Hostinger to the previous working deployment/commit (or run `git revert` cleanly on `main` and push), fix the root cause locally, verify `npm test`, `npm run build`, and `npm start`, then redeploy.

## Deduplication Limitation

Duplicate retry, concurrent in-flight (`409`), and idempotency-conflict (`409`) checks in `server/utils/deduplication.js` use a bounded in-memory cache (`ENQUIRY_DEDUPE_WINDOW_MS`, default `120000` ms). It does not persist across restarts and is not shared across multiple Node.js instances.
