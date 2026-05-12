# 3Dx Studio — Architecture Summary

## Overview
Full-stack 3D printing e-commerce & production management platform built as a Next.js 15 monorepo with server components, server actions, and a PostgreSQL backend.

## System Architecture

```
┌─────────────────────────────────────────────────────────┐
│                      CDN / Vercel Edge                   │
├─────────────────┬───────────────────────────────────────┤
│  Next.js 15 App │  Static Assets / ISR Pages            │
│  (App Router)   │  Server Components + Server Actions   │
├─────────────────┴───────────────────────────────────────┤
│                   Middleware (Auth Guard)                │
├──────────────┬──────────────────┬───────────────────────┤
│  Auth.js v5  │  Route Handlers  │  Server Actions       │
│  (Sessions)  │  (REST API)      │  (Mutations)          │
├──────────────┴──────────────────┴───────────────────────┤
│              Prisma ORM + Neon PostgreSQL               │
├──────────────┬──────────────────┬───────────────────────┤
│  Redis Cache │  S3 File Storage │  Inngest Job Queue    │
│  (Upstash)   │  (AWS / R2)      │  (Background Jobs)    │
├──────────────┴──────────────────┴───────────────────────┤
│  Stripe     │  Resend Email  │  Sentry  │  Slack Alerts │
└─────────────┴────────────────┴──────────┴───────────────┘
```

## Key Design Decisions

| Concern | Choice | Reason |
|---------|--------|--------|
| Auth | Auth.js v5 | Free, flexible, edge-compatible |
| DB | Neon PostgreSQL + Prisma | Serverless-friendly, type-safe |
| Files | S3-compatible (R2/AWS) | Pre-signed URLs, no proxying |
| Jobs | Inngest | Durable, retryable, Next.js-native |
| Cache | Upstash Redis | Serverless Redis, edge-compatible |
| Payments | Stripe | Industry standard, webhook-driven |
| Email | Resend | Developer-friendly, React Email |
| Deploy | Vercel | Zero-config Next.js deployment |

## Request Flow — Quote Submission
1. User fills quote form → React Hook Form + Zod validation
2. `createQuote` server action → Prisma write + S3 upload
3. Inngest `quote.created` event fired
4. Jobs run: email customer, alert admin via Slack, set reminder timer
5. Admin reviews in dashboard → sends quote via `sendQuote` action
6. Customer receives email with payment link
7. Stripe Checkout → webhook `payment_intent.succeeded`
8. Order status updated → Inngest `order.paid` → production queue job
9. Status updates trigger email notifications at each stage

## Role-Based Access
- **customer**: own orders/quotes/files only
- **staff**: view + update order status
- **admin**: full CRUD, analytics, CMS, user management

## Order Status Pipeline
`quote_requested` → `reviewed` → `quoted` → `paid` → `printing` → `post_processing` → `shipped` → `delivered`

## Phase 1 (MVP)
Core quote/order/payment/tracking flow, customer + admin dashboard, file upload, email notifications

## Phase 2
Blog/CMS, advanced analytics, shipping API integration, HubSpot CRM sync, consultation booking, mobile app API
