export const dynamic = "force-dynamic";

import { getAllArtworks, getAllCategories } from "@/lib/sanity/queries";
import { ArtworkGrid } from "@/components/artwork/ArtworkGrid";
import { StaticGallery } from "@/components/artwork/StaticGallery";
import { staticArtworks } from "@/lib/data/static-artworks";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Browse the full collection of original paintings, textile drawings, and handmade art pieces.",
};

interface Props {
  searchParams: { category?: string };
}

export default async function ArtworksPage({ searchParams }: Props) {
  const [allArtworks, categories] = await Promise.all([
    getAllArtworks(),
    getAllCategories(),
  ]);

  const useSanity = allArtworks.length > 0;
  const activeCategory = searchParams.category;

  // ── Sanity path ──────────────────────────────────────────────────────────
  if (useSanity) {
    const artworks = activeCategory
      ? allArtworks.filter((a) => a.category?.slug?.current === activeCategory)
      : allArtworks;

    return (
      <div className="max-w-7xl mx-auto px-6 py-16">
        <PageHeader count={artworks.length} activeCategory={activeCategory} />
        <CategoryFilter categories={categories.map((c) => ({ id: c._id, name: c.name, slug: c.slug.current }))} active={activeCategory} />
        {artworks.length > 0 ? (
          <ArtworkGrid artworks={artworks} />
        ) : (
          <EmptyState />
        )}
      </div>
    );
  }

  // ── Static path (no Sanity yet) ──────────────────────────────────────────
  const filtered = activeCategory
    ? staticArtworks.filter(
        (a) => a.category.toLowerCase() === activeCategory.toLowerCase()
      )
    : staticArtworks;

  const uniqueCategories = Array.from(new Set(staticArtworks.map((a) => a.category)));

  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      <PageHeader count={filtered.length} activeCategory={activeCategory} />
      <CategoryFilter
        categories={uniqueCategories.map((c) => ({ id: c, name: c, slug: c.toLowerCase().replace(/ /g, "-") }))}
        active={activeCategory}
      />
      <StaticGallery artworks={filtered} />
    </div>
  );
}

// ── Shared sub-components ────────────────────────────────────────────────────

function PageHeader({ count, activeCategory }: { count: number; activeCategory?: string }) {
  return (
    <div className="mb-10">
      <p className="text-brand-500 text-xs uppercase tracking-widest mb-2">
        Original Art
      </p>
      <h1 className="font-serif text-4xl md:text-5xl mb-3">The Collection</h1>
      <p className="text-stone-500 text-sm">
        {count} work{count !== 1 ? "s" : ""}
        {activeCategory ? ` · ${activeCategory}` : " · all media"}
      </p>
    </div>
  );
}

function CategoryFilter({
  categories,
  active,
}: {
  categories: { id: string; name: string; slug: string }[];
  active?: string;
}) {
  if (categories.length === 0) return null;
  return (
    <div className="flex flex-wrap gap-2 mb-12">
      <Link
        href="/artworks"
        className={`px-4 py-1.5 rounded-full text-sm border transition-colors ${
          !active
            ? "bg-stone-900 text-white border-stone-900"
            : "border-stone-300 hover:border-stone-700 text-stone-600"
        }`}
      >
        All
      </Link>
      {categories.map((cat) => (
        <Link
          key={cat.id}
          href={`/artworks?category=${cat.slug}`}
          className={`px-4 py-1.5 rounded-full text-sm border transition-colors ${
            active?.toLowerCase() === cat.slug.toLowerCase()
              ? "bg-stone-900 text-white border-stone-900"
              : "border-stone-300 hover:border-stone-700 text-stone-600"
          }`}
        >
          {cat.name}
        </Link>
      ))}
    </div>
  );
}

function EmptyState() {
  return (
    <p className="text-stone-500 text-center py-20">
      No artworks found in this category yet.
    </p>
  );
}
