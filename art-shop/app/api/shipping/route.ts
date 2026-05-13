import { NextRequest, NextResponse } from "next/server";
import { calculateShipping, getAllCountries, ArtworkSize } from "@/lib/shipping/dhl";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const country = searchParams.get("country") ?? "";
  const size = (searchParams.get("size") ?? "medium") as ArtworkSize;

  // Return country list when no country specified
  if (!country) {
    return NextResponse.json({ countries: getAllCountries() });
  }

  const estimate = calculateShipping(country, size);
  if (!estimate) {
    return NextResponse.json({ error: "Country not supported" }, { status: 404 });
  }

  return NextResponse.json(estimate);
}
