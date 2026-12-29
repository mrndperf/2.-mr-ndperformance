// Netlify Function: create Stripe Checkout Session
// Stripe secret key must be stored in Netlify environment variables, never in front-end code.
const CATALOG = {
  stage1_diesel: { name: "Stage 1 Diesel", amount: 2990 },
  stage1_essence: { name: "Stage 1 Essence", amount: 3990 },
  stage2_diesel: { name: "Stage 2 Diesel", amount: 4990 },
  stage2_essence: { name: "Stage 2 Essence", amount: 5990 },
  flexfuel_e85: { name: "FlexFuel E85", amount: 4990 },
  stage1_flexfuel: { name: "Stage 1 + FlexFuel", amount: 6990 },
  tcu_dsg: { name: "Fichier TCU / DSG", amount: 3990 },
  ecu_id: { name: "Diagnostic / identification ECU", amount: 1990 },
  custom_cal: { name: "Calibration personnalisée", amount: 7990 },
  dtc_target: { name: "DTC OFF ciblé (usage autorisé)", amount: 990 },
  pop_bang: { name: "Pop & Bang (conformité à vérifier)", amount: 2990 },
  hardcut: { name: "Hardcut (conformité à vérifier)", amount: 1990 },
  vmax_study: { name: "Vmax — étude de paramétrage", amount: 990 },
  start_stop: { name: "Start & Stop — paramétrage compatible", amount: 1490 }
};

export default async (req) => {
  if (req.method !== "POST") return new Response("Method not allowed", { status: 405 });
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) return Response.json({ error: "STRIPE_SECRET_KEY manquante dans Netlify." }, { status: 500 });

  let body;
  try { body = await req.json(); } catch { return Response.json({ error: "Panier invalide." }, { status: 400 }); }
  if (!Array.isArray(body.items) || body.items.length < 1 || body.items.length > 30) {
    return Response.json({ error: "Panier vide ou trop volumineux." }, { status: 400 });
  }

  const counts = {};
  for (const item of body.items) {
    if (!item || !CATALOG[item.id]) return Response.json({ error: "Article inconnu." }, { status: 400 });
    counts[item.id] = (counts[item.id] || 0) + 1;
  }

  const params = new URLSearchParams();
  params.set("mode", "payment");
  params.set("success_url", `${new URL(req.url).origin}/?payment=success`);
  params.set("cancel_url", `${new URL(req.url).origin}/?payment=cancelled`);
  params.set("billing_address_collection", "auto");
  params.set("customer_creation", "always");
  params.set("allow_promotion_codes", "true");
  params.set("metadata[store]", "MR.ND PERFORMANCE");
  let i = 0;
  for (const [id, quantity] of Object.entries(counts)) {
    const p = CATALOG[id];
    params.set(`line_items[${i}][price_data][currency]`, "eur");
    params.set(`line_items[${i}][price_data][product_data][name]`, p.name);
    params.set(`line_items[${i}][price_data][unit_amount]`, String(p.amount));
    params.set(`line_items[${i}][quantity]`, String(quantity));
    i++;
  }

  const stripeRes = await fetch("https://api.stripe.com/v1/checkout/sessions", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/x-www-form-urlencoded" },
    body: params
  });
  const data = await stripeRes.json();
  if (!stripeRes.ok) return Response.json({ error: data.error?.message || "Erreur Stripe." }, { status: 502 });
  return Response.json({ url: data.url });
};
