import { NextRequest, NextResponse } from "next/server";
import { stripe } from "@/lib/stripe/client";
import type { CartItem } from "@/types";

export async function POST(req: NextRequest) {
  const { items }: { items: CartItem[] } = await req.json();

  if (!items?.length) {
    return NextResponse.json({ error: "Cart is empty" }, { status: 400 });
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  const line_items = items.map((item) => ({
    price_data: {
      currency: "usd",
      product_data: {
        name: item.title,
        images: item.image ? [item.image] : [],
        metadata: { artworkId: item.artworkId, slug: item.slug },
      },
      unit_amount: Math.round(item.price * 100),
    },
    quantity: 1,
  }));

  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    line_items,
    success_url: `${siteUrl}/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${siteUrl}/cart`,
    shipping_address_collection: { allowed_countries: ["US", "GB", "AU", "CA", "DE", "FR", "NL", "SE", "NO", "DK"] },
    metadata: {
      artworkIds: items.map((i) => i.artworkId).join(","),
    },
  });

  return NextResponse.json({ url: session.url });
}
