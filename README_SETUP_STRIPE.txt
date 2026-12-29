MR.ND PERFORMANCE — Stripe Checkout starter

IMPORTANT
- This is a starter integration for Stripe Checkout in TEST MODE.
- Prices in the server function are demo prices and must be confirmed/edited before live sales.
- This package does NOT yet deliver ECU files automatically after payment. It only creates a Stripe Checkout session and redirects the customer to Stripe. Secure digital fulfillment will be the next stage.
- Do not offer illegal road-use modifications that disable emissions-control systems.
- Never put STRIPE_SECRET_KEY in index.html or any public repository.

DEPLOY TO NETLIFY
1. Unzip this package.
2. In Netlify, create a NEW deploy from the folder containing netlify.toml (this folder).
   The site publishes from /public and the server function is in /netlify/functions.
3. Netlify site dashboard > Site configuration > Environment variables.
4. Add STRIPE_SECRET_KEY with your Stripe TEST secret key (starts with sk_test_).
5. Redeploy the site.
6. Open Stripe dashboard and make sure Test mode is enabled.
7. Test a product from the website; Stripe Checkout should open. Use Stripe's official test card 4242 4242 4242 4242, any future expiry and any CVC while in test mode.
8. Check the Stripe test dashboard for the payment. Do not switch to live keys until the full order/delivery process is tested.

NEXT STAGE
- Add Stripe webhook verification and email delivery (Brevo).
- Store digital files privately (e.g. private object storage) and generate short-lived download links only after a verified paid webhook.
- Add order records, refund handling, CGV, legal notices, privacy/cookies and customer support process before public launch.

Stripe test key: use the Stripe dashboard's Developers > API keys > Secret key while Test mode is ON.
