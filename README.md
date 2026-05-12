# 3Dx Studio — 3D Printing Platform

Full-stack 3D printing e-commerce & production management platform.

## Tech Stack

| Layer | Tech |
|-------|------|
| Frontend | Next.js 15, React 19, TypeScript, Tailwind CSS |
| Auth | Auth.js v5 (Google, GitHub, Magic Link) |
| Database | PostgreSQL (Neon) + Prisma ORM |
| Storage | S3-compatible (Cloudflare R2 / AWS S3) |
| Payments | Stripe |
| Email | Resend |
| Jobs | Inngest |
| Cache | Upstash Redis |
| Monitoring | Sentry |
| Deploy | Vercel |

## Quick Start

```bash
# 1. Clone and install
git clone https://github.com/your-org/3dx-studio.git
cd 3dx-studio
npm install

# 2. Environment
cp .env.example .env.local
# Fill in your keys

# 3. Database
npx prisma generate
npx prisma migrate dev
npm run db:seed

# 4. Development
npm run dev

# 5. Inngest (separate terminal)
npm run inngest:dev
```

## Key URLs

| Route | Description |
|-------|-------------|
| `/` | Marketing home |
| `/quote` | Quote request form |
| `/upload` | File upload |
| `/dashboard` | Customer dashboard |
| `/track/[id]` | Order tracking |
| `/admin` | Admin dashboard |
| `/admin/quotes` | Review & send quotes |
| `/admin/orders` | Order management |
| `/admin/analytics` | Business analytics |
| `/api/webhooks/stripe` | Stripe webhook |
| `/api/inngest` | Inngest handler |

## Order Status Pipeline

```
quote_requested → reviewed → quoted → paid → printing → post_processing → shipped → delivered
```

## Environment Variables

See `.env.example` for all required variables.

Required secrets for production:
- `DATABASE_URL` + `DIRECT_URL` — Neon Postgres
- `AUTH_SECRET` — Random 32-byte string
- `STRIPE_SECRET_KEY` + `STRIPE_WEBHOOK_SECRET`
- `RESEND_API_KEY`
- `S3_*` credentials
- `UPSTASH_REDIS_REST_*`
- `INNGEST_EVENT_KEY` + `INNGEST_SIGNING_KEY`

## Deployment

1. Push to GitHub
2. Connect repo to Vercel
3. Add environment variables in Vercel dashboard
4. Set up Stripe webhook: `https://your-domain.com/api/webhooks/stripe`
5. Run migrations: `npx prisma migrate deploy`

## Git Strategy

```
main          — production (protected)
develop       — integration branch
feature/*     — feature branches
fix/*         — bug fixes
chore/*       — maintenance
```

## Phase 2 Roadmap

- [ ] Blog / CMS (MDX)
- [ ] HubSpot CRM sync
- [ ] Shipping API (EasyPost / ShipStation)
- [ ] Calendar booking (Cal.com)
- [ ] Mobile-optimized quote wizard
- [ ] 3D file preview (Three.js)
- [ ] Instant pricing calculator
- [ ] Multi-currency support
