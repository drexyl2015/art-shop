import Link from "next/link";
import Image from "next/image";
import { Badge } from "@/components/ui/Badge";
import type { Artwork } from "@/types";
import { urlFor } from "@/lib/sanity/image";

interface ArtworkCardProps {
  artwork: Artwork;
}

export function ArtworkCard({ artwork }: ArtworkCardProps) {
  const image = artwork.images?.[0];
  const imageUrl = image
    ? urlFor(image).width(600).height(600).fit("crop").url()
    : null;

  return (
    <Link href={`/artwork/${artwork.slug.current}`} className="group block">
      <div className="relative aspect-square rounded-xl overflow-hidden bg-stone-100 mb-4">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={image?.alt || artwork.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-stone-300 text-4xl">
            ✦
          </div>
        )}
        {artwork.sold && (
          <div className="absolute inset-0 bg-stone-900/50 flex items-center justify-center">
            <Badge variant="sold">Sold</Badge>
          </div>
        )}
        {artwork.featured && !artwork.sold && (
          <div className="absolute top-3 left-3">
            <Badge variant="featured">Featured</Badge>
          </div>
        )}
      </div>

      <div className="space-y-1">
        <p className="text-xs text-stone-400 uppercase tracking-widest">
          {artwork.category?.name}
        </p>
        <h3 className="font-serif text-lg text-stone-900 group-hover:text-brand-600 transition-colors">
          {artwork.title}
        </h3>
        <p className="text-sm text-stone-500">{artwork.medium}</p>
        <p className="font-medium text-stone-800">
          {artwork.sold ? (
            <span className="text-stone-400 line-through">${artwork.price.toLocaleString()}</span>
          ) : (
            `$${artwork.price.toLocaleString()}`
          )}
        </p>
      </div>
    </Link>
  );
}
