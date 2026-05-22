import { getStripeClient } from "@/lib/stripe/client";
import { ExternalLink, ShoppingBag } from "lucide-react";
import type { Metadata } from "next";
import Stripe from "stripe";

export const metadata: Metadata = { title: "Orders — Admin" };

function formatDate(ts: number) {
  return new Date(ts * 1000).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function formatAddress(addr: Stripe.Address | null | undefined) {
  if (!addr) return "—";
  return [addr.line1, addr.line2, addr.city, addr.postal_code, addr.country]
    .filter(Boolean)
    .join(", ");
}

function stripeLink(session: Stripe.Checkout.Session) {
  const isTest = session.livemode === false;
  const base = isTest
    ? "https://dashboard.stripe.com/test/payments"
    : "https://dashboard.stripe.com/payments";
  const id = typeof session.payment_intent === "string"
    ? session.payment_intent
    : session.payment_intent?.id;
  return id ? `${base}/${id}` : null;
}

export default async function OrdersPage() {
  const stripe = getStripeClient();
  const result = await stripe.checkout.sessions.list({
    limit: 50,
    expand: ["data.line_items"],
  });

  const orders = result.data.filter((s) => s.payment_status === "paid");

  if (orders.length === 0) {
    return (
      <div className="text-center py-32">
        <ShoppingBag className="w-10 h-10 text-stone-300 mx-auto mb-4" />
        <h1 className="font-serif text-2xl text-stone-700 mb-2">No orders yet</h1>
        <p className="text-stone-400 text-sm">Completed purchases will appear here.</p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-serif text-3xl text-stone-900">Orders</h1>
          <p className="text-stone-500 text-sm mt-1">{orders.length} paid order{orders.length !== 1 ? "s" : ""}</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-stone-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-stone-100 bg-stone-50 text-left">
                <th className="px-5 py-3.5 font-medium text-stone-500 whitespace-nowrap">Date</th>
                <th className="px-5 py-3.5 font-medium text-stone-500 whitespace-nowrap">Buyer</th>
                <th className="px-5 py-3.5 font-medium text-stone-500 whitespace-nowrap">Email</th>
                <th className="px-5 py-3.5 font-medium text-stone-500 whitespace-nowrap">Ship to</th>
                <th className="px-5 py-3.5 font-medium text-stone-500 whitespace-nowrap">Items</th>
                <th className="px-5 py-3.5 font-medium text-stone-500 whitespace-nowrap text-right">Amount</th>
                <th className="px-5 py-3.5 font-medium text-stone-500 whitespace-nowrap"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {orders.map((session) => {
                const buyer = session.customer_details;
                const items = session.line_items?.data ?? [];
                const amount = session.amount_total
                  ? (session.amount_total / 100).toLocaleString("de-DE", {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })
                  : "—";
                const link = stripeLink(session);

                return (
                  <tr key={session.id} className="hover:bg-stone-50 transition-colors">
                    <td className="px-5 py-4 text-stone-500 whitespace-nowrap">
                      {formatDate(session.created)}
                    </td>
                    <td className="px-5 py-4 font-medium text-stone-900 whitespace-nowrap">
                      {buyer?.name ?? "—"}
                    </td>
                    <td className="px-5 py-4 text-stone-600 whitespace-nowrap">
                      {buyer?.email ? (
                        <a
                          href={`mailto:${buyer.email}`}
                          className="hover:text-stone-900 underline underline-offset-2"
                        >
                          {buyer.email}
                        </a>
                      ) : "—"}
                    </td>
                    <td className="px-5 py-4 text-stone-600 max-w-[220px]">
                      <span className="block truncate" title={formatAddress(buyer?.address)}>
                        {formatAddress(buyer?.address)}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-stone-600 max-w-[200px]">
                      <span className="block truncate" title={items.map((i) => i.description).join(", ")}>
                        {items.length > 0
                          ? items.map((i) => i.description).join(", ")
                          : "—"}
                      </span>
                    </td>
                    <td className="px-5 py-4 font-medium text-stone-900 text-right whitespace-nowrap">
                      €{amount}
                    </td>
                    <td className="px-5 py-4 text-right whitespace-nowrap">
                      {link ? (
                        <a
                          href={link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs text-stone-400 hover:text-stone-700 transition-colors"
                          title="View in Stripe"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          Stripe
                        </a>
                      ) : null}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
