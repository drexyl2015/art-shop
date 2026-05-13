import Link from "next/link";
import { getFeaturedArtworks, getAllCategories } from "@/lib/sanity/queries";
import { ArtworkGrid } from "@/components/artwork/ArtworkGrid";
import { ArrowRight, Package, CreditCard, Truck } from "lucide-react";
import { RoomVisualizer } from "@/components/room-visualizer/RoomVisualizer";

export default async function HomePage() {
  const [featuredArtworks, categories] = await Promise.all([
    getFeaturedArtworks(),
    getAllCategories(),
  ]);

  return (
    <>
      {/* ── Hero ───────────────────────────────────────────────── */}
      <section className="relative bg-stone-900 text-stone-50 overflow-hidden">
        {/* Decorative grain texture overlay */}
        <div
          aria-hidden
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
            backgroundSize: "200px",
          }}
        />

        <div className="relative max-w-7xl mx-auto px-6 py-28 md:py-40 grid md:grid-cols-2 gap-16 items-center">
          {/* Copy */}
          <div>
            <p className="text-brand-400 uppercase tracking-[0.25em] text-xs mb-6">
              Original Art · Handmade
            </p>
            <h1 className="font-serif text-5xl md:text-7xl leading-[1.08] mb-8 text-balance">
              Art that lives<br />
              <span className="text-brand-400">with you.</span>
            </h1>
            <p className="text-stone-400 text-lg leading-relaxed mb-10 max-w-md">
              Paintings, textile drawings, and unique handmade pieces — each one
              crafted by hand, sold once, and shipped to your door.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/artworks"
                className="inline-flex items-center gap-2 bg-brand-500 hover:bg-brand-600 text-white px-8 py-3.5 rounded-full font-medium transition-colors"
              >
                Browse the Collection
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 border border-stone-600 hover:border-stone-400 text-stone-300 hover:text-stone-100 px-8 py-3.5 rounded-full font-medium transition-colors"
              >
                About the Artist
              </Link>
            </div>
          </div>

          {/* Hero art placeholder — replace with real image via next/image */}
          <div className="hidden md:grid grid-cols-2 gap-4">
            {[
              { bg: "bg-brand-900/40", h: "h-64", label: "Textile Series" },
              { bg: "bg-stone-700/60", h: "h-48 mt-8", label: "Oil Paintings" },
              { bg: "bg-stone-600/40", h: "h-48", label: "Mixed Media" },
              { bg: "bg-brand-800/30", h: "h-64 -mt-8", label: "Watercolour" },
            ].map((card) => (
              <div
                key={card.label}
                className={`${card.bg} ${card.h} rounded-2xl flex items-end p-4 border border-white/5`}
              >
                <span className="text-xs text-stone-400 uppercase tracking-widest">
                  {card.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Stats bar ──────────────────────────────────────────── */}
      <section className="bg-brand-500 text-white py-5 px-6">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-center md:justify-between gap-6 text-sm font-medium">
          {[
            "✦  Every piece is one of a kind",
            "✦  Worldwide shipping",
            "✦  Secure checkout via Stripe",
            "✦  Artist-direct pricing",
          ].map((item) => (
            <span key={item} className="opacity-90">
              {item}
            </span>
          ))}
        </div>
      </section>

      {/* ── Featured Artworks ──────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="text-brand-500 text-xs uppercase tracking-widest mb-2">
              Handpicked
            </p>
            <h2 className="font-serif text-4xl">Featured Works</h2>
          </div>
          <Link
            href="/artworks"
            className="hidden md:inline-flex items-center gap-1 text-sm text-stone-500 hover:text-stone-900 transition-colors"
          >
            View all <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {featuredArtworks.length > 0 ? (
          <ArtworkGrid artworks={featuredArtworks} />
        ) : (
          /* Placeholder skeleton when no artworks are in Sanity yet */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="group">
                <div
                  className="aspect-square rounded-xl mb-4 flex items-end p-5 text-stone-400 text-xs uppercase tracking-widest"
                  style={{
                    background: [
                      "linear-gradient(135deg,#3b2a1a,#5c3d24)",
                      "linear-gradient(135deg,#1c1917,#44403c)",
                      "linear-gradient(135deg,#292524,#78716c)",
                      "linear-gradient(135deg,#451a03,#92400e)",
                      "linear-gradient(135deg,#1c1917,#57534e)",
                      "linear-gradient(135deg,#3b2a1a,#a16207)",
                    ][i % 6],
                  }}
                >
                  Artwork {i + 1}
                </div>
                <div className="space-y-1.5">
                  <div className="h-2.5 w-20 bg-stone-200 rounded-full animate-pulse" />
                  <div className="h-4 w-40 bg-stone-200 rounded-full animate-pulse" />
                  <div className="h-3 w-28 bg-stone-100 rounded-full animate-pulse" />
                  <div className="h-4 w-16 bg-stone-200 rounded-full animate-pulse" />
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="mt-10 text-center md:hidden">
          <Link
            href="/artworks"
            className="inline-flex items-center gap-1 text-sm text-stone-500 hover:text-stone-900"
          >
            View all works <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>

      {/* ── Categories ─────────────────────────────────────────── */}
      <section className="bg-stone-100 py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-brand-500 text-xs uppercase tracking-widest mb-2">
              Browse by Medium
            </p>
            <h2 className="font-serif text-4xl">Collections</h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {(categories.length > 0
              ? categories.map((cat) => ({
                  label: cat.name,
                  href: `/artworks?category=${cat.slug.current}`,
                }))
              : [
                  { label: "Paintings", href: "/artworks" },
                  { label: "Textile Art", href: "/artworks" },
                  { label: "Watercolour", href: "/artworks" },
                  { label: "Mixed Media", href: "/artworks" },
                ]
            ).map((cat, i) => (
              <Link
                key={cat.label}
                href={cat.href}
                className="group relative aspect-[3/4] rounded-2xl overflow-hidden flex items-end p-5"
                style={{
                  background: [
                    "linear-gradient(160deg,#292524,#57534e)",
                    "linear-gradient(160deg,#451a03,#c2410c)",
                    "linear-gradient(160deg,#1c1917,#44403c)",
                    "linear-gradient(160deg,#3b2a1a,#a16207)",
                  ][i % 4],
                }}
              >
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-300" />
                <div className="relative">
                  <p className="text-white font-serif text-xl">{cat.label}</p>
                  <p className="text-white/60 text-xs mt-1 group-hover:text-white/80 transition-colors">
                    Explore →
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── How it works ───────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-14">
          <p className="text-brand-500 text-xs uppercase tracking-widest mb-2">
            Simple Process
          </p>
          <h2 className="font-serif text-4xl">How it works</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {[
            {
              icon: Package,
              step: "01",
              title: "Browse the Gallery",
              desc: "Explore original artworks across paintings, textiles, and more. Every piece is made by hand.",
            },
            {
              icon: CreditCard,
              step: "02",
              title: "Secure Checkout",
              desc: "Purchase safely through Stripe. Your payment is encrypted and your details are never stored.",
            },
            {
              icon: Truck,
              step: "03",
              title: "Delivered to You",
              desc: "Your artwork is carefully packaged and shipped worldwide. Track your order from studio to door.",
            },
          ].map(({ icon: Icon, step, title, desc }) => (
            <div key={step} className="flex gap-5">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-brand-50 border border-brand-200 flex items-center justify-center">
                <Icon className="w-5 h-5 text-brand-600" />
              </div>
              <div>
                <p className="text-xs text-brand-500 font-medium mb-1">{step}</p>
                <h3 className="font-serif text-lg mb-2">{title}</h3>
                <p className="text-stone-500 text-sm leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── About artist ───────────────────────────────────────── */}
      <section className="bg-stone-900 text-stone-50 py-24 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          {/* Portrait placeholder */}
          <div
            className="aspect-[4/5] rounded-2xl hidden md:block"
            style={{ background: "linear-gradient(160deg,#3b2a1a,#78716c)" }}
          />

          <div>
            <p className="text-brand-400 text-xs uppercase tracking-widest mb-4">
              The Artist
            </p>
            <h2 className="font-serif text-4xl mb-6 leading-tight">
              Art rooted in texture, colour, and story.
            </h2>
            <p className="text-stone-400 leading-relaxed mb-4">
              Each piece begins with an idea — an emotion, a landscape, a
              fragment of memory — and becomes something tangible through layers
              of paint, thread, or ink.
            </p>
            <p className="text-stone-400 leading-relaxed mb-8">
              Every artwork is made by hand, one at a time. When it sells, it is
              gone. That is the nature of original art.
            </p>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 border border-stone-600 hover:border-stone-400 text-stone-300 hover:text-stone-100 px-7 py-3 rounded-full text-sm font-medium transition-colors"
            >
              Read the full story <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── AI Room Visualizer ─────────────────────────────────── */}
      <RoomVisualizer />

      {/* ── CTA / Contact ──────────────────────────────────────── */}
      <section className="max-w-3xl mx-auto px-6 py-24 text-center">
        <p className="text-brand-500 text-xs uppercase tracking-widest mb-4">
          Get in Touch
        </p>
        <h2 className="font-serif text-4xl mb-5 text-balance">
          Looking for a commission or have a question?
        </h2>
        <p className="text-stone-500 mb-8 leading-relaxed">
          Custom commissions are available on request. Reach out to discuss your
          idea, budget, and timeline.
        </p>
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 bg-stone-900 hover:bg-stone-700 text-white px-8 py-3.5 rounded-full font-medium transition-colors"
        >
          Send a message <ArrowRight className="w-4 h-4" />
        </Link>
      </section>
    </>
  );
}
