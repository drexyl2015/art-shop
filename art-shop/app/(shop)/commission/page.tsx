import type { Metadata } from "next";
import { CommissionForm } from "@/components/forms/CommissionForm";
import { Clock, CheckCircle2, Paintbrush, MessageSquare } from "lucide-react";

export const metadata: Metadata = {
  title: "Commission Custom Art",
  description:
    "Commission a unique, hand-painted artwork made entirely to your specification. Share your vision and receive a personalised quote within 2 business days.",
};

const PROCESS = [
  {
    icon: MessageSquare,
    step: "01",
    title: "Submit Your Brief",
    desc: "Fill in the form below. Describe the subject, size, medium, colour palette, and budget. The more detail you provide, the better.",
  },
  {
    icon: Clock,
    step: "02",
    title: "Receive a Quote",
    desc: "Sadiq reviews your brief and sends a personalised quote within 2 business days. No payment is taken at this stage.",
  },
  {
    icon: Paintbrush,
    step: "03",
    title: "Creation Begins",
    desc: "Once you approve the quote and confirm a 50% deposit, work begins. You'll receive progress updates along the way.",
  },
  {
    icon: CheckCircle2,
    step: "04",
    title: "Final Approval & Delivery",
    desc: "Before shipping, you'll receive detailed photos for final approval. Your artwork is then packed with care and shipped worldwide.",
  },
];

export default function CommissionPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-20">
      {/* Header */}
      <div className="max-w-2xl mb-16">
        <p className="text-brand-500 text-xs uppercase tracking-widest mb-4">
          Made for You
        </p>
        <h1 className="font-serif text-4xl md:text-5xl mb-6 leading-tight">
          Commission a Custom Artwork
        </h1>
        <p className="text-stone-600 leading-relaxed mb-4">
          Every great commission begins with a conversation. Whether you have a
          precise reference image or nothing more than a feeling you want to
          capture — describe your vision and let Sadiq bring it to life through
          paint, texture, and craft.
        </p>
        <p className="text-stone-500 text-sm leading-relaxed">
          All commissions are original, hand-made, and one-of-a-kind.
          Minimum price: <strong className="text-stone-700">€500</strong>.
          Shipping worldwide from Dresden, Germany.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-16 items-start">
        {/* Left: process + info */}
        <div>
          {/* Process steps */}
          <h2 className="font-serif text-2xl mb-8">The Commission Process</h2>
          <div className="space-y-7 mb-12">
            {PROCESS.map(({ icon: Icon, step, title, desc }) => (
              <div key={step} className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-brand-50 border border-brand-200 flex items-center justify-center">
                  <Icon className="w-4 h-4 text-brand-600" />
                </div>
                <div>
                  <p className="text-[10px] text-brand-500 font-medium uppercase tracking-widest mb-0.5">
                    {step}
                  </p>
                  <h3 className="font-medium text-stone-800 mb-1">{title}</h3>
                  <p className="text-stone-500 text-sm leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* FAQ / details */}
          <div className="bg-stone-50 rounded-2xl p-6 space-y-4 border border-stone-100">
            <h3 className="font-serif text-lg mb-2">Good to Know</h3>
            {[
              {
                q: "What is the minimum price?",
                a: "All commissions start from €500. Price depends on size, medium, and complexity.",
              },
              {
                q: "How long does it take?",
                a: "Typical delivery is 4–8 weeks from deposit confirmation, depending on the scope of the work.",
              },
              {
                q: "Do you accept international commissions?",
                a: "Yes — all artwork ships worldwide via DHL tracked from Dresden, Germany.",
              },
              {
                q: "Can I see the work in progress?",
                a: "Absolutely. Progress photos are shared at key stages so you stay connected to the creation.",
              },
            ].map(({ q, a }) => (
              <div key={q}>
                <p className="text-sm font-medium text-stone-800 mb-0.5">{q}</p>
                <p className="text-sm text-stone-500 leading-relaxed">{a}</p>
              </div>
            ))}
          </div>

        </div>

        {/* Right: form */}
        <div>
          <h2 className="font-serif text-2xl mb-8">Submit Your Brief</h2>
          <CommissionForm />
        </div>
      </div>
    </div>
  );
}
