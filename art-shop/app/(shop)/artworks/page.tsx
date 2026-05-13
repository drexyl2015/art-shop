import { getAllArtworks, getAllCategories } from "@/lib/sanity/queries";
import { ArtworkGrid } from "@/components/artwork/ArtworkGrid";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "All Artworks",
  description: "Browse the full collection of original paintings, textile drawings, and handmade art pieces.",
};

interface Props {
  searchParams: { category?: string };
}

export default async function ArtworksPage({ searchParams }: Props) {
  const [allArtworks, categories] = await Promise.all([
    getAllArtworks(),
    getAllCategories(),
  ]);

  const activeCategory = searchParams.category;
  const artworks = activeCategory
    ? allArtworks.filter(
        (a) => a.category?.slug?.current === activeCategory
      )
    : allArtworks;

  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      <h1 className="text-4xl font-serif mb-4">The Collection</h1>
      <p className="text-stone-500 mb-10">
        {artworks.length} work{artworks.length !== 1 ? "s" : ""}
        {activeCategory ? ` in ${activeCategory}` : ""}
      </p>

      {/* Category filter */}
      <div className="flex flex-wrap gap-2 mb-10">
        <Link
          href="/artworks"
          className={`px-4 py-1.5 rounded-full text-sm border transition-colors ${
            !activeCategory
              ? "bg-stone-900 text-white border-stone-900"
              : "border-stone-300 hover:border-stone-500"
          }`}
        >
          All
        </Link>
        {categories.map((cat) => (
          <Link
            key={cat._id}
            href={`/artworks?category=${cat.slug.current}`}
            className={`px-4 py-1.5 rounded-full text-sm border transition-colors ${
              activeCategory === cat.slug.current
                ? "bg-stone-900 text-white border-stone-900"
                : "border-stone-300 hover:border-stone-500"
            }`}
          >
            {cat.name}
          </Link>
        ))}
      </div>

      {artworks.length > 0 ? (
        <ArtworkGrid artworks={artworks} />
      ) : (
        <p className="text-stone-500 text-center py-20">
          No artworks found in this category yet.
        </p>
      )}
    </div>
  );
}
