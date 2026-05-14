import type { Metadata } from "next";
import { ContactForm } from "@/components/forms/ContactForm";
import { Mail, Instagram } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch about commissions, purchases, or general enquiries.",
};

export default function ContactPage() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-20">
      <div className="grid md:grid-cols-2 gap-16">
        {/* Info */}
        <div>
          <p className="text-brand-500 text-xs uppercase tracking-widest mb-4">
            Say Hello
          </p>
          <h1 className="font-serif text-4xl mb-6">Get in Touch</h1>
          <p className="text-stone-600 leading-relaxed mb-8">
            Available for commissions, collaborations, and general enquiries.
            Response time is usually within 2 business days.
          </p>

          <ul className="space-y-4 text-sm text-stone-600">
            <li className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-brand-500 flex-shrink-0" />
              <a
                href="mailto:daresadiq2008@yahoo.com"
                className="hover:text-stone-900 hover:underline transition-colors"
              >
                daresadiq2008@yahoo.com
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Instagram className="w-4 h-4 text-brand-500 flex-shrink-0" />
              <a
                href="https://www.instagram.com/sadiqsart"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-stone-900 hover:underline transition-colors"
              >
                @sadiqsart
              </a>
            </li>
          </ul>
        </div>

        {/* Form */}
        <div>
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
