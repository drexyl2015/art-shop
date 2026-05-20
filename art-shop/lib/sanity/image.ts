import imageUrlBuilder from "@sanity/image-url";
import { sanityClient } from "./client";
import type { SanityImage } from "@/types";

if (!sanityClient) {
  throw new Error("Missing or invalid env var: NEXT_PUBLIC_SANITY_PROJECT_ID");
}

const builder = imageUrlBuilder(sanityClient);

export function urlFor(source: SanityImage) {
  return builder.image(source);
}
