"use client";

import { useLanguage } from "@/lib/context/LanguageContext";
import type { Language } from "@/lib/i18n/translations";

const LANGS: { code: Language; label: string; flag: string }[] = [
  { code: "en", label: "EN", flag: "🇬🇧" },
  { code: "de", label: "DE", flag: "🇩🇪" },
  { code: "ru", label: "RU", flag: "🇷🇺" },
];

export function LanguageSwitcher() {
  const { lang, setLang } = useLanguage();

  return (
    <div className="flex items-center gap-0.5 bg-stone-100 rounded-full p-0.5">
      {LANGS.map(({ code, label, flag }) => (
        <button
          key={code}
          onClick={() => setLang(code)}
          className={`px-2.5 py-1 rounded-full text-xs font-medium transition-all ${
            lang === code
              ? "bg-white shadow-sm text-stone-900"
              : "text-stone-500 hover:text-stone-700"
          }`}
          title={`Switch to ${label}`}
        >
          <span className="mr-0.5">{flag}</span> {label}
        </button>
      ))}
    </div>
  );
}
