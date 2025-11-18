# My Store — Minimal Next.js ecommerce

## Run locally

1. `npm install`
2. `npm run dev`
3. Open `http://localhost:3000`

## Deploy

- Create a GitHub repo, push code.
- Connect repo to Vercel or Netlify for automatic deploys.

## To add Stripe Checkout (production)

1. Add `STRIPE_SECRET_KEY` to your hosting env.
2. Replace `pages/api/create-checkout-session.js` with Stripe session creation and return `session.url`.

