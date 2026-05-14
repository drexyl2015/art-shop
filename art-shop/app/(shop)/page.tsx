import Link from "next/link";
import { LocalImage } from "@/components/ui/LocalImage";
import { ArrowRight, Package, CreditCard, Truck, Instagram, Paintbrush, MessageSquare, Sparkles, CheckCircle2 } from "lucide-react";

export default async function HomePage() {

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

          {/* Hero artwork grid */}
          <div className="hidden md:grid grid-cols-2 gap-4">
            {[
              { src: "/images/hero/artwork-1.jpg", h: "h-64", alt: "Featured artwork", gradient: "linear-gradient(135deg,#1a1412,#3d2b1a)" },
              { src: "/images/hero/artwork-2.jpg", h: "h-48 mt-8", alt: "Studio artwork", gradient: "linear-gradient(135deg,#1c1917,#44403c)" },
              { src: "/images/hero/artwork-3.jpg", h: "h-48", alt: "Original painting", gradient: "linear-gradient(135deg,#292524,#78716c)" },
              { src: "/images/hero/artwork-4.jpg", h: "h-64 -mt-8", alt: "Textile art", gradient: "linear-gradient(135deg,#3b2a1a,#a16207)" },
            ].map((card) => (
              <div
                key={card.src}
                className={`relative ${card.h} rounded-2xl overflow-hidden border border-white/5`}
              >
                <LocalImage
                  src={card.src}
                  alt={card.alt}
                  fallbackGradient={card.gradient}
                  fill
                  className="rounded-2xl"
                />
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

      {/* ── How it works ───────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <p className="text-brand-500 text-xs uppercase tracking-widest mb-2">
            Two Ways to Own Original Art
          </p>
          <h2 className="font-serif text-4xl mb-4">How It Works</h2>
          <p className="text-stone-500 text-sm max-w-xl mx-auto leading-relaxed">
            Whether you fall in love with a piece already on the wall, or carry
            a specific vision in your mind — there's a path made for you.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* ── Path A: Buy from Collection ── */}
          <div className="bg-stone-50 border border-stone-200 rounded-3xl p-8 flex flex-col">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-11 h-11 rounded-full bg-brand-500 text-white flex items-center justify-center text-sm font-bold flex-shrink-0">
                A
              </div>
              <div>
                <p className="text-xs text-brand-500 uppercase tracking-widest mb-0.5">
                  Ready to Own
                </p>
                <h3 className="font-serif text-2xl leading-tight">
                  Buy from the Collection
                </h3>
              </div>
            </div>

            <p className="text-stone-500 text-sm leading-relaxed mb-8">
              Explore an ever-growing collection of original paintings, mixed
              media, and wearable art. Every piece is one-of-a-kind — once it
              sells, it is gone forever. No prints. No reproductions.
            </p>

            <div className="space-y-5 mb-10 flex-1">
              {[
                {
                  icon: Package,
                  step: "01",
                  title: "Browse the Gallery",
                  desc: "Filter by category, medium, or price. Every artwork includes full dimensions, materials, and a detailed description.",
                },
                {
                  icon: CreditCard,
                  step: "02",
                  title: "Secure Checkout",
                  desc: "Pay safely through Stripe. Your payment is encrypted and your details are never stored on our servers.",
                },
                {
                  icon: Truck,
                  step: "03",
                  title: "Delivered to Your Door",
                  desc: "Carefully packed and shipped worldwide via DHL from Dresden, Germany. Tracked from studio to door.",
                },
              ].map(({ icon: Icon, step, title, desc }) => (
                <div key={step} className="flex gap-4">
                  <div className="flex-shrink-0 w-9 h-9 rounded-full bg-white border border-brand-200 flex items-center justify-center">
                    <Icon className="w-4 h-4 text-brand-500" />
                  </div>
                  <div>
                    <p className="text-[10px] text-brand-500 font-medium uppercase tracking-widest mb-0.5">
                      {step}
                    </p>
                    <h4 className="font-medium text-stone-800 text-sm mb-0.5">
                      {title}
                    </h4>
                    <p className="text-stone-500 text-xs leading-relaxed">
                      {desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <Link
              href="/artworks"
              className="inline-flex items-center justify-center gap-2 bg-brand-500 hover:bg-brand-600 text-white px-7 py-3 rounded-full text-sm font-medium transition-colors"
            >
              Browse the Collection
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* ── Path B: Commission ── */}
          <div className="bg-stone-900 text-stone-50 rounded-3xl p-8 flex flex-col">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-11 h-11 rounded-full bg-brand-500 text-white flex items-center justify-center text-sm font-bold flex-shrink-0">
                B
              </div>
              <div>
                <p className="text-xs text-brand-400 uppercase tracking-widest mb-0.5">
                  Made for You
                </p>
                <h3 className="font-serif text-2xl leading-tight">
                  Commission Custom Art
                </h3>
              </div>
            </div>

            <p className="text-stone-400 text-sm leading-relaxed mb-8">
              Have a specific idea, a cherished memory, or a space that needs
              something truly personal? Commission an original artwork made
              entirely to your specification — from concept to canvas.
              Starting from <span className="text-brand-400 font-semibold">€500</span>.
            </p>

            <div className="space-y-5 mb-10 flex-1">
              {[
                {
                  icon: MessageSquare,
                  step: "01",
                  title: "Share Your Vision",
                  desc: "Tell us the subject, mood, colour palette, dimensions, and intended space. No idea is too detailed or too abstract.",
                },
                {
                  icon: Sparkles,
                  step: "02",
                  title: "Consultation & Quote",
                  desc: "Sadiq reviews your brief and sends a personalised quote within 2 business days. Work begins once you approve.",
                },
                {
                  icon: Paintbrush,
                  step: "03",
                  title: "Creation",
                  desc: "Your artwork is painted by hand, one of a kind, using the finest materials. Progress updates keep you connected.",
                },
                {
                  icon: CheckCircle2,
                  step: "04",
                  title: "Approval & Delivery",
                  desc: "You receive photos for final approval before shipping. Packed with care and delivered worldwide.",
                },
              ].map(({ icon: Icon, step, title, desc }) => (
                <div key={step} className="flex gap-4">
                  <div className="flex-shrink-0 w-9 h-9 rounded-full bg-stone-800 border border-stone-700 flex items-center justify-center">
                    <Icon className="w-4 h-4 text-brand-400" />
                  </div>
                  <div>
                    <p className="text-[10px] text-brand-400 font-medium uppercase tracking-widest mb-0.5">
                      {step}
                    </p>
                    <h4 className="font-medium text-stone-100 text-sm mb-0.5">
                      {title}
                    </h4>
                    <p className="text-stone-400 text-xs leading-relaxed">
                      {desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <Link
              href="/commission"
              className="inline-flex items-center justify-center gap-2 bg-brand-500 hover:bg-brand-600 text-white px-7 py-3 rounded-full text-sm font-medium transition-colors"
            >
              Start a Commission
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Instagram Gallery ─────────────────────────────────── */}
      <section className="bg-stone-100 py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-brand-500 text-xs uppercase tracking-widest mb-2">
              @sadiqsart
            </p>
            <h2 className="font-serif text-4xl mb-3">From the Studio</h2>
            <p className="text-stone-500 text-sm">
              A glimpse into the work — follow along for new pieces and behind-the-scenes
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-10">
            {[
              { src: "/images/gallery/01.jpg", alt: "Elephant painting" },
              { src: "/images/gallery/02.jpg", alt: "Diptych faces artwork" },
              { src: "/images/gallery/03.jpg", alt: "Black and white figure" },
              { src: "/images/gallery/04.jpg", alt: "Floral portrait" },
              { src: "/images/gallery/05.jpg", alt: "Euro note painting" },
              { src: "/images/gallery/06.jpg", alt: "Figure painting with gold" },
            ].map((img, i) => (
              <a
                key={img.src}
                href="https://www.instagram.com/sadiqsart"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${img.alt} — view on Instagram`}
                className="relative aspect-square rounded-xl overflow-hidden group block"
              >
                <LocalImage
                  src={img.src}
                  alt={img.alt}
                  fallbackGradient={
                    [
                      "linear-gradient(135deg,#3b2a1a,#5c3d24)",
                      "linear-gradient(135deg,#1c1917,#44403c)",
                      "linear-gradient(135deg,#292524,#78716c)",
                      "linear-gradient(135deg,#451a03,#92400e)",
                      "linear-gradient(135deg,#1c1917,#57534e)",
                      "linear-gradient(135deg,#3b2a1a,#a16207)",
                    ][i]
                  }
                  fill
                  className="group-hover:scale-105 transition-transform duration-500 rounded-xl"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 rounded-xl flex items-center justify-center">
                  <Instagram className="w-6 h-6 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              </a>
            ))}
          </div>

          <div className="text-center">
            <a
              href="https://www.instagram.com/sadiqsart"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-stone-900 hover:bg-stone-700 text-white px-8 py-3.5 rounded-full font-medium transition-colors"
            >
              <Instagram className="w-4 h-4" />
              Follow @sadiqsart
            </a>
          </div>
        </div>
      </section>

      {/* ── About artist ───────────────────────────────────────── */}
      <section className="bg-stone-900 text-stone-50 py-24 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          {/* Artist portrait */}
          <div className="relative aspect-[4/5] rounded-2xl hidden md:block overflow-hidden">
            <LocalImage
              src="/images/artist/portrait.jpg"
              alt="The artist in the studio"
              fallbackGradient="linear-gradient(160deg,#3b2a1a,#78716c)"
              fill
              className="rounded-2xl"
            />
          </div>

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
