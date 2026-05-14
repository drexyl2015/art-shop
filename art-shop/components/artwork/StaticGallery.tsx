"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ShoppingBag, Mail, Tag, Ruler } from "lucide-react";
import type { StaticArtwork } from "@/lib/data/static-artworks";

interface Props {
  artworks: StaticArtwork[];
}

export function StaticGallery({ artworks }: Props) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {artworks.map((artwork) => (
        <ArtworkCard key={artwork.id} artwork={artwork} />
      ))}
    </div>
  );
}

function ArtworkCard({ artwork }: { artwork: StaticArtwork }) {
  const [hovered, setHovered] = useState(false);

  return (
    <article
      className="group flex flex-col"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image */}
      <div className="relative aspect-square rounded-2xl overflow-hidden bg-stone-100">
        <Image
          src={artwork.image}
          alt={artwork.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />

        {/* Overlay on hover */}
        <div
          className={`absolute inset-0 bg-stone-900/60 flex flex-col justify-end p-5 transition-opacity duration-300 ${
            hovered ? "opacity-100" : "opacity-0"
          }`}
        >
          <p className="text-white/80 text-xs leading-relaxed line-clamp-3 mb-4">
            {artwork.description}
          </p>
          <div className="flex gap-2">
            <Link
              href="/contact"
              className="flex-1 flex items-center justify-center gap-1.5 bg-white text-stone-900 hover:bg-stone-100 py-2.5 rounded-full text-xs font-medium transition-colors"
            >
              <Mail className="w-3.5 h-3.5" />
              Enquire
            </Link>
            {artwork.available && (
              <Link
                href="/contact"
                className="flex-1 flex items-center justify-center gap-1.5 bg-brand-500 hover:bg-brand-600 text-white py-2.5 rounded-full text-xs font-medium transition-colors"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                Purchase
              </Link>
            )}
          </div>
        </div>

        {/* Availability badge */}
        {!artwork.available && (
          <div className="absolute top-3 left-3 bg-stone-800/80 text-white text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full">
            Sold
          </div>
        )}
        {artwork.featured && artwork.available && (
          <div className="absolute top-3 left-3 bg-brand-500 text-white text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full">
            Featured
          </div>
        )}
      </div>

      {/* Meta */}
      <div className="mt-4 space-y-1.5">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-[10px] text-brand-500 uppercase tracking-widest">
              {artwork.category}
            </p>
            <h3 className="font-serif text-lg leading-tight">{artwork.title}</h3>
          </div>
          <p className="font-medium text-stone-900 text-sm whitespace-nowrap mt-0.5">
            €{artwork.price.toLocaleString()}
          </p>
        </div>

        <div className="flex items-center gap-3 text-xs text-stone-400">
          <span className="flex items-center gap-1">
            <Tag className="w-3 h-3" />
            {artwork.medium.split("·")[0].trim()}
          </span>
          {artwork.dimensions !== "Standard cap" &&
            artwork.dimensions !== "Traditional balalaika" && (
              <span className="flex items-center gap-1">
                <Ruler className="w-3 h-3" />
                {artwork.dimensions}
              </span>
            )}
        </div>
      </div>
    </article>
  );
}
