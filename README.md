# PV-HRO development foundation

Not production-ready. Do not expose to the public or collect real PII. Content is derived from supplied blueprint and action plan. Registration, logo, leadership, photos, tax and payment approvals require verification.

## Run locally

Prerequisites: Node 22, npm, Docker Compose. From project root:

```sh
npm install
docker compose up -d
cp .env.example .env
npx tsx apps/api/scripts/keygen.ts
```

Paste the generated JSON into PII_KEYRING in .env (single-quote the entire value); replace PASSWORD_PEPPER with a random secret (`openssl rand -hex 32`). Then:

```sh
npm run db:generate
npm run db:push
cd apps/api
ADMIN_EMAIL=admin@example.invalid ADMIN_PASSWORD='replace-with-unique-long-password' npx tsx scripts/create-admin.ts
cd ../..
npm run dev
```

Enroll the printed TOTP secret in an authenticator privately. Open http://localhost:3000 and /admin. Use synthetic data only. Run `npm test`, `npm run typecheck`, `npm run build`. Docker Compose runs PostgreSQL only. Use a managed PostgreSQL instance and private API service for future Vercel/Render deployment; configure same-origin proxy, HTTPS and secrets before deployment. API currently binds loopback for local use.

## Launch checklist / requirement mapping

- Public routes: apps/web/app; ten objectives: content/programs.json; design tokens: globals.css.
- Forms: RequestForm.tsx, shared schema, API requests route; encrypted persistence implemented in source.
- Admin: login/TOTP, protected case detail access, status/assignment updates, encrypted internal notes, separate member/contribution/donor pages, request-type filters, and website draft/edit/publish/unpublish management. Granular roles and specialised volunteer/partner workflows remain pending.
- Crypto: packages/crypto; hybrid encryption/signature primitives and tests; signed sessions, receipts, webhooks, archive signing and browser encryption pending.
- Membership registration, member login, digital cards and certificates, guest/member donations, Razorpay checkout, captured-payment verification and printable/downloadable receipts are implemented. Payments stay disabled until gateway keys are configured. Recurring payments, tax and FCRA checks remain pending.
- Missing: approved translations and locale routing, RTL, MDX, verified focus areas and leadership content, real gallery, impact charts, advanced motion, SEO sitemap/OG/JSON-LD, privacy export/delete, signed audit, passkeys, bot protection, CSP nonce, distributed lockout, upload/AV, TLS hybrid proxy, versioned migrations, seed, Playwright, ESLint and production deployment validation.
- Verify all helplines and content with advocate; obtain consented media and approved policies; confirm membership terms. No fabricated achievements.
- Run full build, integration tests, accessibility and Lighthouse tests at all requested widths; independent security review before launch.
- After schema changes, run `npm run db:generate` and apply `npm run db:push` only to the intended development database. Do not use real case data until production security, privacy, and legal approvals are complete.

## Membership and Razorpay setup

Apply the updated Prisma schema to your development database (`npm run db:generate`, then `npm run db:push`). Registration creates a private member profile and a downloadable card; membership activates and the certificate unlocks only after captured payment. District Community Membership is Rs. 2,000 and State Impact Membership is Rs. 5,000. These are single membership contributions, with no automatic renewal or invented expiry period.

Set server-only `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET` and `RAZORPAY_WEBHOOK_SECRET` in `.env`. Start with Razorpay test keys. Enable automatic payment capture in Razorpay. Configure a public HTTPS webhook at `/api/payments/webhook`, subscribe to `payment.captured`, and use the same webhook secret. Only this signed webhook bypasses the browser Origin check. Secret keys never enter client code. Checkout signature verification is followed by a server API check of payment ID, order, amount, currency and captured status. The webhook is idempotent; receipt checks and profile refresh also reconcile missed callbacks.

Production builds and `next start` use `.next-production`; the development server uses `.next` so both can run without overwriting each other's output.

Donate on the landing page (`/#donate`) or `/donate` without an account. Logged-in member donations are associated using the server session. Full name, Indian mobile number, email, occupation and consent are required; a donor message is optional. Guest receipt access is retained in session storage for the current browser tab, so guests should download their receipt before closing it. Receipts and profile documents download as standalone SVG files; receipts also support Print / Save as PDF. Receipts from test keys are marked TEST. They make no tax exemption claim.

Admin pages: `/admin/members`, `/admin/membership-contributions`, `/admin/member-donations`, `/admin/guest-donors`. Sign in at `/admin` first. Lists show the most recent 500 records and distinguish pending contributions from captured payments. Contact details and donor messages are encrypted at rest. Member sessions use a separate HTTP-only cookie. Gateway live testing, refunds/disputes and automatic revocation, account recovery and email verification are not implemented; complete those operational requirements before public launch.

## About-page document coverage and publishing

See [DOCUMENT_IMPLEMENTATION_AUDIT.md](DOCUMENT_IMPLEMENTATION_AUDIT.md) for the requirement-by-requirement review of `ABOUT US Land page.docx`, implementation locations, publication instructions and outstanding real-world records/configuration.

The site now includes the full About/foundation sections, service categories, SDGs, helpline, private case-study intake, member red alerts, public representative directory, governance, media, offices, partners and resource/download pages. `/admin/content` manages approved public entries using the existing `Content` model. Personal directory profiles and identifiable gallery images require an explicit publication-permission confirmation. Drafts are excluded by the public API.

Member alerts are encrypted requests using registered account contact details; administrators find them by selecting Member red alerts at `/admin`. Case studies use the Case-study reports filter and are not automatically published. The new content workflow does not require a new database model; existing member/contribution models still need the earlier Prisma setup if not already applied. Test discovery is scoped to application/package source tests so browser-preview files are excluded.
