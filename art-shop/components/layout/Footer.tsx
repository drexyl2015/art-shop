import Link from "next/link";
import { Instagram, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-stone-900 text-stone-400 py-14 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Brand */}
        <div>
          <p className="font-serif text-stone-100 text-lg mb-3">Art Studio</p>
          <p className="text-sm leading-relaxed">
            Original paintings, textile drawings, and handmade art — each piece
            one of a kind.
          </p>
        </div>

        {/* Navigation */}
        <div>
          <p className="text-stone-200 text-sm font-medium mb-4 uppercase tracking-widest">
            Explore
          </p>
          <ul className="space-y-2 text-sm">
            {[
              { href: "/artworks", label: "Gallery" },
              { href: "/about", label: "About" },
              { href: "/contact", label: "Contact" },
              { href: "/cart", label: "Cart" },
            ].map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-stone-200 transition-colors">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <p className="text-stone-200 text-sm font-medium mb-4 uppercase tracking-widest">
            Connect
          </p>
          <div className="flex gap-4">
            <a
              href="https://www.instagram.com/sadiqsart"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-stone-200 transition-colors"
              aria-label="Follow @sadiqsart on Instagram"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <Link
              href="/contact"
              className="hover:text-stone-200 transition-colors"
              aria-label="Email"
            >
              <Mail className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-10 pt-6 border-t border-stone-800 text-xs text-stone-600 flex flex-col md:flex-row justify-between gap-2">
        <p>© {new Date().getFullYear()} Art Studio. All rights reserved.</p>
        <p>Secure payments via Stripe · Shipped worldwide</p>
      </div>
    </footer>
  );
}
