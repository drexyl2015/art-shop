import { getArtworkBySlug, getAllArtworks } from "@/lib/sanity/queries";
import { urlFor } from "@/lib/sanity/image";
import { notFound } from "next/navigation";
import Image from "next/image";
import type { Metadata } from "next";
import { AddToCartButton } from "@/components/artwork/AddToCartButton";
import { Badge } from "@/components/ui/Badge";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const artworks = await getAllArtworks();
  return artworks.map((a) => ({ slug: a.slug.current }));
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { slug } = await props.params;
  const artwork = await getArtworkBySlug(slug);
  if (!artwork) return {};
  return {
    title: artwork.title,
    description: artwork.description || `${artwork.medium} — $${artwork.price}`,
  };
}

export default async function ArtworkDetailPage(props: Props) {
  const { slug } = await props.params;
  const artwork = await getArtworkBySlug(slug);
  if (!artwork) notFound();

  const primaryImage = artwork.images?.[0];
  const imageUrl = primaryImage
    ? urlFor(primaryImage).width(900).height(900).fit("crop").url()
    : null;

  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        {/* Image */}
        <div className="relative aspect-square rounded-lg overflow-hidden bg-stone-100">
          {imageUrl ? (
            <Image
              src={imageUrl}
              alt={primaryImage?.alt || artwork.title}
              fill
              className="object-cover"
              priority
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-stone-400">
              No image
            </div>
          )}
        </div>

        {/* Details */}
        <div className="sticky top-8">
          {artwork.category && (
            <Badge variant="category" className="mb-3">
              {artwork.category.name}
            </Badge>
          )}

          <h1 className="text-4xl font-serif mb-2">{artwork.title}</h1>

          <p className="text-2xl font-medium text-stone-700 mb-6">
            ${artwork.price.toLocaleString()}
          </p>

          <dl className="space-y-2 text-sm text-stone-600 mb-8">
            <div className="flex gap-4">
              <dt className="w-28 text-stone-400">Medium</dt>
              <dd>{artwork.medium}</dd>
            </div>
            {artwork.dimensions && (
              <div className="flex gap-4">
                <dt className="w-28 text-stone-400">Dimensions</dt>
                <dd>{artwork.dimensions}</dd>
              </div>
            )}
            {artwork.year && (
              <div className="flex gap-4">
                <dt className="w-28 text-stone-400">Year</dt>
                <dd>{artwork.year}</dd>
              </div>
            )}
          </dl>

          {artwork.description && (
            <p className="text-stone-600 leading-relaxed mb-8">
              {artwork.description}
            </p>
          )}

          {artwork.sold ? (
            <div className="inline-flex items-center gap-2 bg-stone-100 text-stone-500 px-6 py-3 rounded-full">
              <span className="w-2 h-2 rounded-full bg-stone-400" />
              This piece has been sold
            </div>
          ) : (
            <AddToCartButton artwork={artwork} imageUrl={imageUrl || ""} />
          )}
        </div>
      </div>

      {/* Thumbnail strip */}
      {artwork.images && artwork.images.length > 1 && (
        <div className="flex gap-3 mt-8">
          {artwork.images.map((img, i) => (
            <div
              key={i}
              className="w-20 h-20 relative rounded overflow-hidden bg-stone-100"
            >
              <Image
                src={urlFor(img).width(160).height(160).fit("crop").url()}
                alt={img.alt || `View ${i + 1}`}
                fill
                className="object-cover"
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
