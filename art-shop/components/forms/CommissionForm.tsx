"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import toast from "react-hot-toast";

interface CommissionData {
  name: string;
  email: string;
  artworkType: string;
  medium: string;
  dimensions: string;
  concept: string;
  colourPalette: string;
  budget: string;
  timeline: string;
  useCase: string;
  notes: string;
}

const EMPTY: CommissionData = {
  name: "",
  email: "",
  artworkType: "",
  medium: "",
  dimensions: "",
  concept: "",
  colourPalette: "",
  budget: "",
  timeline: "",
  useCase: "",
  notes: "",
};

export function CommissionForm() {
  const [form, setForm] = useState<CommissionData>(EMPTY);
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/commission", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error();
      setSent(true);
      toast.success("Commission request sent! Expect a reply within 2 business days.");
      setForm(EMPTY);
    } catch {
      toast.error("Something went wrong. Please try again or email directly.");
    } finally {
      setLoading(false);
    }
  }

  const inputClass =
    "w-full border border-stone-200 focus:border-stone-400 focus:outline-none rounded-xl px-4 py-3 text-sm bg-white transition-colors";
  const selectClass = inputClass + " appearance-none cursor-pointer";
  const labelClass = "block text-xs text-stone-500 mb-1.5 font-medium";

  if (sent) {
    return (
      <div className="bg-brand-50 border border-brand-200 rounded-2xl p-8 text-center">
        <div className="w-12 h-12 rounded-full bg-brand-500 text-white flex items-center justify-center mx-auto mb-4 text-xl">
          ✓
        </div>
        <h3 className="font-serif text-xl mb-2">Request Received</h3>
        <p className="text-stone-600 text-sm leading-relaxed">
          Thank you for your commission brief. Sadiq will review your request
          and get back to you within 2 business days with a personalised quote.
        </p>
        <button
          onClick={() => setSent(false)}
          className="mt-6 text-xs text-brand-600 hover:text-brand-800 underline underline-offset-2"
        >
          Submit another request
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Contact */}
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>Your Name *</label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            required
            placeholder="Full name"
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass}>Email Address *</label>
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            required
            placeholder="your@email.com"
            className={inputClass}
          />
        </div>
      </div>

      {/* Artwork type & medium */}
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>Artwork Type</label>
          <select
            name="artworkType"
            value={form.artworkType}
            onChange={handleChange}
            className={selectClass}
          >
            <option value="">Select type…</option>
            <option value="Painting">Painting</option>
            <option value="Textile Art">Textile Art</option>
            <option value="Mixed Media">Mixed Media</option>
            <option value="Wearable Art">Wearable Art (cap, jacket, etc.)</option>
            <option value="Other">Other / Not sure</option>
          </select>
        </div>
        <div>
          <label className={labelClass}>Preferred Medium</label>
          <select
            name="medium"
            value={form.medium}
            onChange={handleChange}
            className={selectClass}
          >
            <option value="">Select medium…</option>
            <option value="Acrylic">Acrylic</option>
            <option value="Oil">Oil</option>
            <option value="Watercolour">Watercolour</option>
            <option value="Mixed Media">Mixed Media</option>
            <option value="Textile / Fabric">Textile / Fabric</option>
            <option value="No preference">No preference</option>
          </select>
        </div>
      </div>

      {/* Dimensions */}
      <div>
        <label className={labelClass}>Desired Dimensions</label>
        <input
          name="dimensions"
          value={form.dimensions}
          onChange={handleChange}
          placeholder="e.g. 80 × 80 cm, A3, or approximately 1m wide"
          className={inputClass}
        />
      </div>

      {/* Concept */}
      <div>
        <label className={labelClass}>Concept & Description *</label>
        <textarea
          name="concept"
          value={form.concept}
          onChange={handleChange}
          required
          rows={5}
          placeholder="Describe the subject, mood, story, or emotion you want this artwork to capture. Be as detailed as you like — the more you share, the more precisely it can be brought to life."
          className={inputClass}
        />
      </div>

      {/* Colour palette */}
      <div>
        <label className={labelClass}>Colour Palette / Mood</label>
        <input
          name="colourPalette"
          value={form.colourPalette}
          onChange={handleChange}
          placeholder="e.g. earthy tones, deep blues and gold, black and white, vibrant and bold…"
          className={inputClass}
        />
      </div>

      {/* Budget & timeline */}
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>Budget Range *</label>
          <select
            name="budget"
            value={form.budget}
            onChange={handleChange}
            required
            className={selectClass}
          >
            <option value="">Select budget…</option>
            <option value="€500 – €800">€500 – €800</option>
            <option value="€800 – €1,500">€800 – €1,500</option>
            <option value="€1,500 – €3,000">€1,500 – €3,000</option>
            <option value="€3,000+">€3,000+</option>
          </select>
        </div>
        <div>
          <label className={labelClass}>Timeline</label>
          <select
            name="timeline"
            value={form.timeline}
            onChange={handleChange}
            className={selectClass}
          >
            <option value="">Select timeline…</option>
            <option value="2–4 weeks">2–4 weeks</option>
            <option value="4–8 weeks">4–8 weeks</option>
            <option value="8+ weeks">8+ weeks</option>
            <option value="Flexible">Flexible / No rush</option>
          </select>
        </div>
      </div>

      {/* Use case */}
      <div>
        <label className={labelClass}>Intended Use</label>
        <select
          name="useCase"
          value={form.useCase}
          onChange={handleChange}
          className={selectClass}
        >
          <option value="">Select use…</option>
          <option value="Home">Home (personal living space)</option>
          <option value="Office">Office / Workspace</option>
          <option value="Gift">Gift</option>
          <option value="Commercial">Commercial (hotel, restaurant, etc.)</option>
          <option value="Other">Other</option>
        </select>
      </div>

      {/* Additional notes */}
      <div>
        <label className={labelClass}>Anything Else?</label>
        <textarea
          name="notes"
          value={form.notes}
          onChange={handleChange}
          rows={3}
          placeholder="References, inspirations, delivery address, or any other details…"
          className={inputClass}
        />
      </div>

      <p className="text-xs text-stone-400 leading-relaxed">
        All commissions start from <strong className="text-stone-600">€500</strong>.
        After submitting, you'll receive a personalised quote within 2 business days.
        No payment is taken until you approve the quote.
      </p>

      <Button
        type="submit"
        variant="secondary"
        size="lg"
        className="w-full"
        disabled={loading}
      >
        {loading ? "Sending Request…" : "Submit Commission Brief"}
      </Button>
    </form>
  );
}
