# KhalidTech platform starter

This is the first hosted-platform code foundation for KhalidTech, using Next.js + Supabase. It is not yet a live store and does not process payments.

## Included
- Mobile-friendly storefront with search and demo fallback products
- Supabase email/password sign-up and login page
- Admin page protected by a Supabase profile role check
- SQL schema with row-level security for profiles, products, orders and order items
- Installable-web-app manifest starter

## Before using
1. Create a Supabase project.
2. In Supabase SQL Editor, run `supabase/schema.sql`.
3. In Supabase Project Settings, copy the project URL and public/anon key.
4. Copy `.env.example` to `.env.local` and fill in the public Supabase values.
5. Never put `SUPABASE_SERVICE_ROLE_KEY` or `PAYSTACK_SECRET_KEY` in browser code or expose them publicly.
6. Deploy this project to Vercel and add the same environment variables in Vercel project settings.
7. Register your own customer account, find its UUID in Supabase Authentication, then run the owner-promotion SQL statement at the bottom of `schema.sql` with your UUID.

## Payment safety
Paystack integration is intentionally not activated in this starter. A real checkout must create a payment transaction on a server route, verify the Paystack signature/webhook on the server, and only mark an order paid after server-side verification. Never trust a success redirect from the browser alone. Do not share secret keys in chat.

## Important gaps before public launch
- Complete secure checkout and server-side stock reservation
- Paystack transaction initialization and webhook verification
- Bank transfer instructions/reconciliation
- Admin product image upload to private/public storage bucket
- Order creation API with validated prices from database
- Delivery fee/coverage rules, customer address form and notifications
- Production review, privacy policy, terms, refund policy and testing

## Local development
Install Node.js, then run:
```bash
npm install
cp .env.example .env.local
npm run dev
```
Open http://localhost:3000.

The account and admin routes need Supabase configuration and the SQL schema before they can work. Sample products are clearly marked as demo content.
