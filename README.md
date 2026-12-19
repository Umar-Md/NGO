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
- Admin: login/TOTP, protected case detail access, status/assignment updates, and encrypted internal notes. Granular roles, search/filtering, volunteer/partner/donation workflows, and full CMS CRUD remain pending.
- Crypto: packages/crypto; hybrid encryption/signature primitives and tests; signed sessions, receipts, webhooks, archive signing and browser encryption pending.
- Donations disabled: gateway, recurring payments, PDF receipts, tax and FCRA checks pending.
- Missing: approved translations and locale routing, RTL, MDX, verified focus areas and leadership content, real gallery, impact charts, advanced motion, SEO sitemap/OG/JSON-LD, privacy export/delete, signed audit, passkeys, bot protection, CSP nonce, distributed lockout, upload/AV, TLS hybrid proxy, versioned migrations, seed, Playwright, ESLint and production deployment validation.
- Verify all helplines and content with advocate; obtain consented media and approved policies; confirm membership terms. No fabricated achievements.
- Run full build, integration tests, accessibility and Lighthouse tests at all requested widths; independent security review before launch.
- After schema changes, run `npm run db:generate` and apply `npm run db:push` only to the intended development database. Do not use real case data until production security, privacy, and legal approvals are complete.
