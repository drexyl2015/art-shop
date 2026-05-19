import imageUrlBuilder from "@sanity/image-url";
import { createClient } from "@sanity/client";
import type { SanityImage } from "@/types";

const rawId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? "";
if (!rawId || !/^[a-z0-9-]+$/.test(rawId)) {
  throw new Error("Missing or invalid env var: NEXT_PUBLIC_SANITY_PROJECT_ID");
}
const safeProjectId = rawId;

const imageClient = createClient({
  projectId: safeProjectId,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  apiVersion: "2024-01-01",
  useCdn: true,
});

const builder = imageUrlBuilder(imageClient);

export function urlFor(source: SanityImage) {
  return builder.image(source);
}
