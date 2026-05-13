// DHL shipping rates from Walter-Arnold-Straße 7, 01219 Dresden, Germany
// Rates are approximate 2024/25 DHL Express Worldwide figures.
// A 2-business-day safety buffer is always added (BUFFER_DAYS).

export interface ShippingEstimate {
  cost: number;
  currency: string;
  minDays: number;
  maxDays: number;
  carrier: string;
  countryName: string;
}

export type ArtworkSize = "small" | "medium" | "large";

// rates tuple: [≤2 kg, ≤5 kg, ≤10 kg, ≤31.5 kg]
interface ZoneData {
  name: string;
  minDays: number;
  maxDays: number;
  rates: [number, number, number, number];
}

const ZONES: Record<string, ZoneData> = {
  // ── Germany domestic ───────────────────────────────────────────────
  DE: { name: "Germany", minDays: 1, maxDays: 2, rates: [5.99, 8.49, 12.49, 19.49] },
  // ── EU Zone 1 (neighbouring) ───────────────────────────────────────
  AT: { name: "Austria", minDays: 2, maxDays: 3, rates: [14.99, 18.99, 24.99, 34.99] },
  CH: { name: "Switzerland", minDays: 2, maxDays: 4, rates: [16.99, 21.99, 28.99, 39.99] },
  NL: { name: "Netherlands", minDays: 2, maxDays: 4, rates: [14.99, 18.99, 24.99, 34.99] },
  BE: { name: "Belgium", minDays: 2, maxDays: 4, rates: [14.99, 18.99, 24.99, 34.99] },
  LU: { name: "Luxembourg", minDays: 2, maxDays: 3, rates: [14.99, 18.99, 24.99, 34.99] },
  FR: { name: "France", minDays: 3, maxDays: 5, rates: [16.99, 21.99, 28.99, 39.99] },
  PL: { name: "Poland", minDays: 2, maxDays: 4, rates: [14.99, 18.99, 24.99, 34.99] },
  CZ: { name: "Czech Republic", minDays: 2, maxDays: 3, rates: [14.99, 18.99, 24.99, 34.99] },
  DK: { name: "Denmark", minDays: 2, maxDays: 4, rates: [16.99, 21.99, 28.99, 39.99] },
  SK: { name: "Slovakia", minDays: 2, maxDays: 4, rates: [16.99, 21.99, 28.99, 39.99] },
  HU: { name: "Hungary", minDays: 3, maxDays: 5, rates: [19.99, 25.99, 33.99, 46.99] },
  // ── EU Zone 2 ──────────────────────────────────────────────────────
  ES: { name: "Spain", minDays: 4, maxDays: 6, rates: [22.99, 29.99, 39.99, 54.99] },
  IT: { name: "Italy", minDays: 4, maxDays: 6, rates: [22.99, 29.99, 39.99, 54.99] },
  PT: { name: "Portugal", minDays: 4, maxDays: 6, rates: [24.99, 31.99, 41.99, 56.99] },
  SE: { name: "Sweden", minDays: 3, maxDays: 5, rates: [19.99, 25.99, 33.99, 46.99] },
  NO: { name: "Norway", minDays: 3, maxDays: 5, rates: [24.99, 31.99, 41.99, 56.99] },
  FI: { name: "Finland", minDays: 3, maxDays: 5, rates: [22.99, 29.99, 39.99, 54.99] },
  IE: { name: "Ireland", minDays: 4, maxDays: 6, rates: [24.99, 31.99, 41.99, 56.99] },
  GR: { name: "Greece", minDays: 4, maxDays: 7, rates: [26.99, 34.99, 44.99, 59.99] },
  RO: { name: "Romania", minDays: 4, maxDays: 6, rates: [22.99, 29.99, 39.99, 54.99] },
  BG: { name: "Bulgaria", minDays: 4, maxDays: 7, rates: [24.99, 31.99, 41.99, 56.99] },
  HR: { name: "Croatia", minDays: 4, maxDays: 6, rates: [22.99, 29.99, 39.99, 54.99] },
  // ── Rest of Europe ─────────────────────────────────────────────────
  GB: { name: "United Kingdom", minDays: 3, maxDays: 5, rates: [22.99, 29.99, 39.99, 54.99] },
  TR: { name: "Turkey", minDays: 4, maxDays: 7, rates: [29.99, 39.99, 52.99, 74.99] },
  UA: { name: "Ukraine", minDays: 5, maxDays: 9, rates: [34.99, 44.99, 59.99, 84.99] },
  // ── Americas ───────────────────────────────────────────────────────
  US: { name: "United States", minDays: 5, maxDays: 8, rates: [39.99, 54.99, 74.99, 99.99] },
  CA: { name: "Canada", minDays: 5, maxDays: 8, rates: [39.99, 54.99, 74.99, 99.99] },
  MX: { name: "Mexico", minDays: 5, maxDays: 9, rates: [44.99, 59.99, 79.99, 109.99] },
  BR: { name: "Brazil", minDays: 6, maxDays: 10, rates: [49.99, 64.99, 84.99, 119.99] },
  AR: { name: "Argentina", minDays: 6, maxDays: 10, rates: [49.99, 64.99, 84.99, 119.99] },
  // ── Asia Pacific ───────────────────────────────────────────────────
  JP: { name: "Japan", minDays: 5, maxDays: 8, rates: [44.99, 59.99, 79.99, 104.99] },
  CN: { name: "China", minDays: 5, maxDays: 9, rates: [44.99, 59.99, 79.99, 104.99] },
  KR: { name: "South Korea", minDays: 5, maxDays: 8, rates: [44.99, 59.99, 79.99, 104.99] },
  AU: { name: "Australia", minDays: 6, maxDays: 10, rates: [49.99, 64.99, 84.99, 114.99] },
  NZ: { name: "New Zealand", minDays: 7, maxDays: 11, rates: [54.99, 69.99, 89.99, 119.99] },
  SG: { name: "Singapore", minDays: 5, maxDays: 8, rates: [44.99, 59.99, 79.99, 104.99] },
  IN: { name: "India", minDays: 5, maxDays: 9, rates: [44.99, 59.99, 79.99, 109.99] },
  // ── Middle East & Africa ───────────────────────────────────────────
  AE: { name: "UAE", minDays: 4, maxDays: 7, rates: [39.99, 54.99, 74.99, 99.99] },
  SA: { name: "Saudi Arabia", minDays: 4, maxDays: 7, rates: [39.99, 54.99, 74.99, 99.99] },
  QA: { name: "Qatar", minDays: 4, maxDays: 7, rates: [39.99, 54.99, 74.99, 99.99] },
  ZA: { name: "South Africa", minDays: 6, maxDays: 10, rates: [49.99, 64.99, 84.99, 114.99] },
  // ── Russia ─────────────────────────────────────────────────────────
  RU: { name: "Russia", minDays: 7, maxDays: 14, rates: [49.99, 64.99, 89.99, 124.99] },
};

// Package weight estimates by artwork size
function packageWeightKg(size: ArtworkSize): number {
  switch (size) {
    case "small":  return 1.5;  // up to ~40 cm
    case "medium": return 4.0;  // 40–80 cm
    case "large":  return 9.0;  // 80 cm+
  }
}

function rateIndex(weightKg: number): 0 | 1 | 2 | 3 {
  if (weightKg <= 2)  return 0;
  if (weightKg <= 5)  return 1;
  if (weightKg <= 10) return 2;
  return 3;
}

// 2 extra buffer days added to all estimates
const BUFFER_DAYS = 2;

export function calculateShipping(
  countryCode: string,
  size: ArtworkSize = "medium"
): ShippingEstimate | null {
  const zone = ZONES[countryCode.toUpperCase()];
  if (!zone) return null;

  const weight = packageWeightKg(size);
  const idx = rateIndex(weight);

  return {
    cost: zone.rates[idx],
    currency: "EUR",
    minDays: zone.minDays + BUFFER_DAYS,
    maxDays: zone.maxDays + BUFFER_DAYS,
    carrier: "DHL Express",
    countryName: zone.name,
  };
}

export function getAllCountries(): { code: string; name: string }[] {
  return Object.entries(ZONES)
    .map(([code, z]) => ({ code, name: z.name }))
    .sort((a, b) => a.name.localeCompare(b.name));
}
