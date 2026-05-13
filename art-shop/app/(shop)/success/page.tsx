import Link from "next/link";
import { CheckCircle, ArrowRight } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Order Confirmed" };

export default function SuccessPage() {
  return (
    <div className="max-w-lg mx-auto px-6 py-32 text-center">
      <CheckCircle className="w-14 h-14 text-green-500 mx-auto mb-6" />
      <h1 className="font-serif text-4xl mb-4">Thank you!</h1>
      <p className="text-stone-600 leading-relaxed mb-8">
        Your order is confirmed. You'll receive a confirmation email shortly.
        Your artwork will be carefully packaged and shipped to you.
      </p>
      <Link
        href="/artworks"
        className="inline-flex items-center gap-2 bg-stone-900 hover:bg-stone-700 text-white px-7 py-3 rounded-full text-sm font-medium transition-colors"
      >
        Continue browsing <ArrowRight className="w-4 h-4" />
      </Link>
    </div>
  );
}
