import { createClient } from "next-sanity";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const isConfigured = projectId && /^[a-z0-9-]+$/.test(projectId);

export const sanityClient = isConfigured
  ? createClient({
      projectId,
      dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
      apiVersion: "2025-03-04",
      useCdn: process.env.NODE_ENV === "production",
      perspective: "published",
      token: process.env.SANITY_API_TOKEN,
    })
  : null;
