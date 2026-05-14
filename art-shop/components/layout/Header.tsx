"use client";

import Link from "next/link";
import { ShoppingBag, Menu, X, Instagram } from "lucide-react";
import { useCartStore } from "@/lib/store/cart";
import { useState } from "react";
import { clsx } from "clsx";
import { LanguageSwitcher } from "@/components/language/LanguageSwitcher";
import { useLanguage } from "@/lib/context/LanguageContext";

export function Header() {
  const totalItems = useCartStore((s) => s.totalItems());
  const [menuOpen, setMenuOpen] = useState(false);
  const { t } = useLanguage();

  const navLinks = [
    { href: "/artworks", label: t.nav.gallery },
    { href: "/commission", label: t.nav.commission },
    { href: "/about", label: t.nav.about },
    { href: "/contact", label: t.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-50 bg-stone-50/90 backdrop-blur border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="font-serif text-xl text-stone-900 tracking-tight"
        >
          Art Studio
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-stone-600 hover:text-stone-900 transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          {/* Instagram */}
          <a
            href="https://www.instagram.com/sadiqsart"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:flex p-2 hover:bg-stone-100 rounded-full transition-colors text-stone-600 hover:text-stone-900"
            aria-label="Follow @sadiqsart on Instagram"
          >
            <Instagram className="w-5 h-5" />
          </a>

          {/* Language switcher — desktop */}
          <div className="hidden md:block">
            <LanguageSwitcher />
          </div>

          {/* Cart */}
          <Link
            href="/cart"
            className="relative p-2 hover:bg-stone-100 rounded-full transition-colors"
            aria-label="Cart"
          >
            <ShoppingBag className="w-5 h-5 text-stone-700" />
            {totalItems > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-brand-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </Link>

          {/* Mobile menu toggle */}
          <button
            type="button"
            className="md:hidden p-2 hover:bg-stone-100 rounded-full"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            {menuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      <div
        className={clsx(
          "md:hidden overflow-hidden transition-all duration-300",
          menuOpen ? "max-h-64 border-t border-stone-100" : "max-h-0"
        )}
      >
        <nav className="flex flex-col px-6 py-3 gap-3">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-stone-700 py-1"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          {/* Language switcher — mobile */}
          <div className="pt-2 pb-1 border-t border-stone-100">
            <LanguageSwitcher />
          </div>
        </nav>
      </div>
    </header>
  );
}
