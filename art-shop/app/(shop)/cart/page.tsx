"use client";

import { useCartStore } from "@/lib/store/cart";
import Image from "next/image";
import Link from "next/link";
import { Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useState } from "react";
import toast from "react-hot-toast";
import { useLanguage } from "@/lib/context/LanguageContext";

const VAT_RATE = 0.07; // §12 Abs. 2 Nr. 13 UStG — original artworks

function vatAmount(gross: number) {
  return gross * (VAT_RATE / (1 + VAT_RATE));
}

function netAmount(gross: number) {
  return gross - vatAmount(gross);
}

export default function CartPage() {
  const { items, removeItem, totalPrice, clearCart } = useCartStore();
  const { lang } = useLanguage();
  const [loading, setLoading] = useState(false);

  async function handleCheckout() {
    if (items.length === 0) return;
    setLoading(true);
    try {
      const res = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items, locale: lang }),
      });
      const { url, error } = await res.json();
      if (error) throw new Error(error);
      window.location.href = url;
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Checkout failed. Please try again.";
      toast.error(msg);
      setLoading(false);
    }
  }

  if (items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-32 text-center">
        <ShoppingBag className="w-12 h-12 text-stone-300 mx-auto mb-5" />
        <h1 className="font-serif text-3xl mb-3">Your cart is empty</h1>
        <p className="text-stone-500 mb-8">
          Browse the collection to find a piece you love.
        </p>
        <Link
          href="/artworks"
          className="inline-flex items-center gap-2 bg-stone-900 hover:bg-stone-700 text-white px-7 py-3 rounded-full text-sm font-medium transition-colors"
        >
          Browse artworks <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-16">
      <h1 className="font-serif text-4xl mb-10">Your Cart</h1>

      <div className="grid md:grid-cols-[1fr_320px] gap-10">
        {/* Items */}
        <ul className="divide-y divide-stone-100">
          {items.map((item) => (
            <li key={item.artworkId} className="flex gap-5 py-6">
              <div className="relative w-24 h-24 rounded-lg overflow-hidden bg-stone-100 flex-shrink-0">
                {item.image && (
                  <Image src={item.image} alt={item.title} fill className="object-cover" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <Link
                  href={`/artwork/${item.slug}`}
                  className="font-serif text-lg hover:text-brand-600 transition-colors truncate block"
                >
                  {item.title}
                </Link>
                <p className="text-stone-500 text-sm mt-1">
                  €{item.price.toLocaleString("de-DE", { minimumFractionDigits: 2 })}
                </p>
              </div>
              <button
                onClick={() => removeItem(item.artworkId)}
                className="self-center p-2 text-stone-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors"
                aria-label="Remove"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </li>
          ))}
        </ul>

        {/* Summary */}
        <div className="bg-stone-50 rounded-2xl p-6 h-fit sticky top-24">
          <h2 className="font-serif text-xl mb-5">Order Summary</h2>
          <div className="space-y-2 text-sm text-stone-600 mb-5">
            {items.map((item) => (
              <div key={item.artworkId} className="flex justify-between">
                <span className="truncate pr-4">{item.title}</span>
                <span className="flex-shrink-0">€{item.price.toLocaleString("de-DE", { minimumFractionDigits: 2 })}</span>
              </div>
            ))}
          </div>
          <div className="border-t border-stone-200 pt-3 space-y-1.5 text-sm text-stone-500 mb-3">
            <div className="flex justify-between">
              <span>Netto</span>
              <span>€{netAmount(totalPrice()).toLocaleString("de-DE", { minimumFractionDigits: 2 })}</span>
            </div>
            <div className="flex justify-between">
              <span>MwSt. 7% (inkl.)</span>
              <span>€{vatAmount(totalPrice()).toLocaleString("de-DE", { minimumFractionDigits: 2 })}</span>
            </div>
          </div>
          <div className="border-t border-stone-200 pt-3 mb-6 flex justify-between font-medium text-stone-900">
            <span>Gesamt (inkl. MwSt.)</span>
            <span>€{totalPrice().toLocaleString("de-DE", { minimumFractionDigits: 2 })}</span>
          </div>
          <Button
            type="button"
            variant="primary"
            size="lg"
            className="w-full"
            onClick={handleCheckout}
            disabled={loading}
          >
            {loading ? "Redirecting…" : "Proceed to Checkout"}
          </Button>
          <p className="text-center text-xs text-stone-400 mt-3">
            Secure payment via Stripe
          </p>
        </div>
      </div>
    </div>
  );
}
