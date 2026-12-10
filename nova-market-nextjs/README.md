# NOVA Market — Next.js e-commerce starter

A responsive storefront with login, registration, forgot-password and code-reset screens, product cards, a flash-sale countdown, cart-count demo, and community preview.

## Run locally

1. Install Node.js 20+.
2. Copy `.env.example` to `.env.local`.
3. Set `AUTH_SECRET` to a long random value.
4. For the requested administrator account, generate a bcrypt hash for the password you want to use and place it in `ADMIN_PASSWORD_HASH`. Keep the plaintext password out of source control.
5. Run `npm install` then `npm run dev`.
6. Open http://localhost:3000.

Generate a bcrypt hash using:
```bash
node -e "const b=require('bcryptjs'); b.hash('YOUR_PRIVATE_PASSWORD',12).then(console.log)"
```

## Important implementation notes

- The starter uses an in-memory Map for users and reset codes. Data is lost when the server restarts and is not suitable for production or multiple server instances.
- Reset codes are logged to the development server terminal. The API deliberately avoids confirming whether an email exists. Configure an SMTP provider and deliver codes by email before production use.
- `ADMIN_EMAIL` defaults to `mdruhulamin96888@gmail.com`. Set `ADMIN_PASSWORD_HASH` locally to the bcrypt hash of the password you intend to use. No plaintext password is stored in this project.
- Product cards and the countdown are demo data. The cart is a UI demonstration; no payment is processed.
- Product comments, real bids/offers, inventory, orders, payment processing, and persistent user data need a database and trusted server APIs. Add rate limiting, CSRF/origin protections, email verification, audit logs, and a payment provider before launch.
- The demo seeded admin account becomes available once `ADMIN_PASSWORD_HASH` is set. The seeded user is not persisted outside the running process.

## Suggested production stack

PostgreSQL + Prisma for persistence, SMTP transactional email for reset codes, Stripe or a local payment gateway for checkout, and object storage/CDN for product images.
