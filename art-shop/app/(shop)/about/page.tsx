import { getArtist } from "@/lib/sanity/queries";
import { urlFor } from "@/lib/sanity/image";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { Instagram, Mail, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "About",
  description: "Meet the artist behind the paintings, textile drawings, and handmade art.",
};

export default async function AboutPage() {
  const artist = await getArtist();

  const photoUrl = artist?.photo
    ? urlFor(artist.photo).width(700).height(875).fit("crop").url()
    : null;

  return (
    <div className="max-w-6xl mx-auto px-6 py-20">
      <div className="grid md:grid-cols-2 gap-16 items-start">
        {/* Photo */}
        <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-stone-100">
          {photoUrl ? (
            <Image src={photoUrl} alt={artist!.name} fill className="object-cover" priority />
          ) : (
            <div
              className="w-full h-full"
              style={{ background: "linear-gradient(160deg,#3b2a1a,#78716c)" }}
            />
          )}
        </div>

        {/* Bio */}
        <div className="pt-4">
          <p className="text-brand-500 text-xs uppercase tracking-widest mb-4">The Artist</p>
          <h1 className="font-serif text-4xl mb-6">
            {artist?.name ?? "About the Artist"}
          </h1>

          {artist?.statement && (
            <blockquote className="border-l-2 border-brand-400 pl-5 italic text-stone-600 text-lg leading-relaxed mb-8">
              "{artist.statement}"
            </blockquote>
          )}

          <div className="text-stone-600 leading-relaxed space-y-4 mb-10">
            {artist?.bio ? (
              artist.bio.split("\n").map((para, i) => <p key={i}>{para}</p>)
            ) : (
              <>
                <p>
                  Each piece begins with an idea — an emotion, a landscape, a fragment of
                  memory — and becomes something tangible through layers of paint, thread, or ink.
                </p>
                <p>
                  The studio practice spans oil painting, textile drawing, watercolour, and
                  mixed media. Every artwork is made by hand, one at a time.
                </p>
                <p>
                  Commissions are open. If you'd like a custom piece, get in touch to discuss
                  your vision.
                </p>
              </>
            )}
          </div>

          <div className="flex flex-wrap gap-4">
            {artist?.instagram && (
              <a
                href={artist.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-stone-300 hover:border-stone-700 px-5 py-2.5 rounded-full text-sm transition-colors"
              >
                <Instagram className="w-4 h-4" /> Instagram
              </a>
            )}
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-stone-900 hover:bg-stone-700 text-white px-5 py-2.5 rounded-full text-sm transition-colors"
            >
              <Mail className="w-4 h-4" /> Contact
            </Link>
            <Link
              href="/artworks"
              className="inline-flex items-center gap-2 text-sm text-stone-500 hover:text-stone-800 transition-colors"
            >
              View artworks <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
