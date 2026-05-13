import { sanityClient } from "./client";
import type { Artwork, Category, Artist } from "@/types";

const artworkFields = `
  _id,
  title,
  slug,
  price,
  images[] { ..., "alt": alt },
  category->{ _id, name, slug },
  medium,
  dimensions,
  year,
  description,
  sold,
  featured
`;

export async function getAllArtworks(): Promise<Artwork[]> {
  if (!sanityClient) return [];
  return sanityClient.fetch(
    `*[_type == "artwork"] | order(_createdAt desc) { ${artworkFields} }`
  );
}

export async function getFeaturedArtworks(): Promise<Artwork[]> {
  if (!sanityClient) return [];
  return sanityClient.fetch(
    `*[_type == "artwork" && featured == true] | order(_createdAt desc)[0...6] { ${artworkFields} }`
  );
}

export async function getArtworkBySlug(slug: string): Promise<Artwork | null> {
  if (!sanityClient) return null;
  return sanityClient.fetch(
    `*[_type == "artwork" && slug.current == $slug][0] { ${artworkFields} }`,
    { slug }
  );
}

export async function getArtworksByCategory(
  categorySlug: string
): Promise<Artwork[]> {
  if (!sanityClient) return [];
  return sanityClient.fetch(
    `*[_type == "artwork" && category->slug.current == $categorySlug] | order(_createdAt desc) { ${artworkFields} }`,
    { categorySlug }
  );
}

export async function getAllCategories(): Promise<Category[]> {
  if (!sanityClient) return [];
  return sanityClient.fetch(
    `*[_type == "category"] | order(name asc) { _id, name, slug, description }`
  );
}

export async function getArtist(): Promise<Artist | null> {
  if (!sanityClient) return null;
  return sanityClient.fetch(
    `*[_type == "artist"][0] { _id, name, bio, statement, photo, instagram, email }`
  );
}

export async function markArtworkSold(artworkId: string): Promise<void> {
  if (!sanityClient) return;
  await sanityClient
    .patch(artworkId)
    .set({ sold: true })
    .commit();
}
