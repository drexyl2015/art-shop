import { NextRequest, NextResponse } from "next/server";
import { getStripeClient } from "@/lib/stripe/client";
import { markArtworkSold } from "@/lib/sanity/queries";
import Stripe from "stripe";
import nodemailer from "nodemailer";
import { escapeHtml } from "@/lib/escapeHtml";

export const runtime = "nodejs";

async function sendPurchaseNotification(session: Stripe.Checkout.Session) {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (!host || !user || !pass) {
    // Log to console when SMTP is not configured
    console.log("[Purchase] New sale:", {
      sessionId: session.id,
      total: session.amount_total,
      currency: session.currency,
      buyer: session.customer_details?.email,
    });
    return;
  }

  const transport = nodemailer.createTransport({
    host,
    port: Number(process.env.SMTP_PORT ?? 587),
    secure: Number(process.env.SMTP_PORT ?? 587) === 465,
    auth: { user, pass },
  });

  const buyer = session.customer_details;
  const total = session.amount_total
    ? (session.amount_total / 100).toFixed(2)
    : "—";
  const currency = (session.currency ?? "eur").toUpperCase();

  await transport.sendMail({
    from: process.env.EMAIL_FROM ?? user,
    to: process.env.EMAIL_TO ?? user,
    subject: `New artwork sale — ${currency} ${total}`,
    html: `
      <div style="font-family:sans-serif;max-width:600px;margin:0 auto;color:#1c1917">
        <h2 style="color:#78350f;border-bottom:2px solid #fef3c7;padding-bottom:12px">
          New Purchase Received
        </h2>
        <table style="width:100%;border-collapse:collapse;margin-top:16px">
          <tr>
            <td style="padding:8px 0;color:#78716c;width:140px">Amount</td>
            <td style="padding:8px 0;font-weight:600">${currency} ${total}</td>
          </tr>
          <tr>
            <td style="padding:8px 0;color:#78716c">Buyer name</td>
            <td style="padding:8px 0">${buyer?.name ? escapeHtml(buyer.name) : "—"}</td>
          </tr>
          <tr>
            <td style="padding:8px 0;color:#78716c">Buyer email</td>
            <td style="padding:8px 0">${buyer?.email ? escapeHtml(buyer.email) : "—"}</td>
          </tr>
          <tr>
            <td style="padding:8px 0;color:#78716c">Ship to</td>
            <td style="padding:8px 0">
              ${buyer?.address?.line1 ? escapeHtml(buyer.address.line1) : ""}${buyer?.address?.line2 ? ", " + escapeHtml(buyer.address.line2) : ""}<br/>
              ${buyer?.address?.city ? escapeHtml(buyer.address.city) : ""} ${buyer?.address?.postal_code ? escapeHtml(buyer.address.postal_code) : ""}<br/>
              ${buyer?.address?.country ? escapeHtml(buyer.address.country) : ""}
            </td>
          </tr>
          <tr>
            <td style="padding:8px 0;color:#78716c">Session ID</td>
            <td style="padding:8px 0;font-size:12px;color:#a8a29e">${session.id}</td>
          </tr>
        </table>
        <p style="margin-top:24px;font-size:13px;color:#a8a29e">
          Log in to your <a href="https://dashboard.stripe.com" style="color:#d97706">Stripe dashboard</a>
          to view full order details and manage fulfilment.
        </p>
      </div>
    `,
  });
}

export async function POST(req: NextRequest) {
  const body = await req.text();
  const sig = req.headers.get("stripe-signature");

  if (!sig) {
    return NextResponse.json({ error: "Missing signature" }, { status: 400 });
  }

  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!webhookSecret) {
    console.error("Missing env var: STRIPE_WEBHOOK_SECRET");
    return NextResponse.json({ error: "Webhook not configured" }, { status: 500 });
  }

  let event: Stripe.Event;
  try {
    event = getStripeClient().webhooks.constructEvent(body, sig, webhookSecret);
  } catch {
    return NextResponse.json(
      { error: "Invalid webhook signature" },
      { status: 400 }
    );
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    const artworkIds = session.metadata?.artworkIds?.split(",") ?? [];

    await Promise.all([
      ...artworkIds.map((id) => markArtworkSold(id)),
      sendPurchaseNotification(session),
    ]);
  }

  return NextResponse.json({ received: true });
}

