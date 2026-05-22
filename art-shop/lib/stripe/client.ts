import Stripe from "stripe";

export function getStripeClient(): Stripe {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) {
    throw new Error(
      "Payment service is not configured. Please set STRIPE_SECRET_KEY in Vercel Environment Variables."
    );
  }
  return new Stripe(key, { apiVersion: "2024-04-10" });
}
