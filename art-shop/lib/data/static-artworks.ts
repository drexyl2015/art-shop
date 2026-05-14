// Static artwork catalog — used when Sanity CMS has no artworks yet.
// Add new pieces by:
//  1. Dropping the image into public/images/gallery/ (e.g. 07.jpg, 08.jpg …)
//  2. Adding an entry below following the same shape.

export interface StaticArtwork {
  id: string;
  slug: string;
  title: string;
  medium: string;
  dimensions: string;
  year: number;
  price: number;
  currency: string;
  category: "Paintings" | "Textile Art";
  image: string;
  description: string;
  available: boolean;
  featured?: boolean;
}

export const staticArtworks: StaticArtwork[] = [
  {
    id: "duality",
    slug: "duality",
    title: "Duality",
    medium: "Mixed media · acrylic · gold leaf on canvas",
    dimensions: "80 × 80 cm",
    year: 2025,
    price: 1800,
    currency: "EUR",
    category: "Paintings",
    image: "/images/gallery/01.jpg",
    description:
      "Two abstract faces emerge from cracked ivory and deep charcoal — a meditation on the coexistence of opposing forces within a single soul. Hand-applied gold leaf catches the light differently at every angle.",
    available: true,
    featured: true,
  },
  {
    id: "duality-ii",
    slug: "duality-ii",
    title: "Duality II",
    medium: "Mixed media · acrylic · gold leaf on canvas",
    dimensions: "80 × 80 cm",
    year: 2025,
    price: 1800,
    currency: "EUR",
    category: "Paintings",
    image: "/images/gallery/02.jpg",
    description:
      "Companion piece to Duality — the same series seen from a new angle, revealing deeper textures and the subtle interplay of shadow across the sculpted surface.",
    available: true,
    featured: true,
  },
  {
    id: "power-and-grace",
    slug: "power-and-grace",
    title: "Power & Grace",
    medium: "Acrylic · gold leaf on canvas",
    dimensions: "100 × 140 cm",
    year: 2025,
    price: 2200,
    currency: "EUR",
    category: "Paintings",
    image: "/images/gallery/05.jpg",
    description:
      "A large-format figurative painting in monochrome silver and black with explosive gold leaf brushstrokes. Raw tension, quiet power — the kind of painting that changes the atmosphere of a room.",
    available: true,
    featured: true,
  },
  {
    id: "power-and-grace-ii",
    slug: "power-and-grace-ii",
    title: "Power & Grace II",
    medium: "Acrylic · gold leaf on canvas",
    dimensions: "100 × 140 cm",
    year: 2025,
    price: 2200,
    currency: "EUR",
    category: "Paintings",
    image: "/images/gallery/06.jpg",
    description:
      "The second view of the Power & Grace canvas — revealing intricate layered brushwork, liquid gold accents, and the full drama of this large-format figurative piece.",
    available: true,
  },

  {
    id: "wild-spirit",
    slug: "wild-spirit",
    title: "Wild Spirit",
    medium: "Acrylic · watercolour on canvas",
    dimensions: "120 × 160 cm",
    year: 2025,
    price: 3200,
    currency: "EUR",
    category: "Paintings",
    image: "/images/gallery/07.jpg",
    description:
      "A commanding large-format portrait of a woman adorned with a sweeping feather headdress — earth tones and burnt orange exploding into watercolour washes of blue and black. Raw, spiritual, and impossible to ignore.",
    available: true,
    featured: true,
  },
  {
    id: "panthera",
    slug: "panthera-cap",
    title: "Panthera",
    medium: "Acrylic on fabric · rhinestone embellishment",
    dimensions: "Baseball cap · one size",
    year: 2025,
    price: 380,
    currency: "EUR",
    category: "Paintings",
    image: "/images/gallery/08.jpg",
    description:
      "A black panther bursts from the crown in crimson and jet black, crowned with a hand-applied rhinestone chain collar. One-of-a-kind wearable art — painted once, worn forever.",
    available: true,
  },
  {
    id: "raw",
    slug: "raw",
    title: "Raw",
    medium: "Acrylic on paper",
    dimensions: "70 × 50 cm",
    year: 2025,
    price: 950,
    currency: "EUR",
    category: "Paintings",
    image: "/images/gallery/09.jpg",
    description:
      "A visceral figure study in black, white, and grey — bold, slashing brushstrokes that strip the subject down to pure form and tension. No colour needed when the gesture says everything.",
    available: true,
  },
  {
    id: "bloom",
    slug: "bloom",
    title: "Bloom",
    medium: "Acrylic · texture paste · gold leaf on canvas",
    dimensions: "60 × 80 cm",
    year: 2025,
    price: 1800,
    currency: "EUR",
    category: "Paintings",
    image: "/images/gallery/10.jpg",
    description:
      "A woman disappears beneath a crown of sculpted white peonies — teal washes and hand-applied gold leaf surround her in quiet opulence. The flowers bloom where her sight should be. One of the most tactile pieces in the collection.",
    available: true,
    featured: true,
  },
  {
    id: "ubuntu",
    slug: "ubuntu",
    title: "Ubuntu",
    medium: "Acrylic on canvas",
    dimensions: "80 × 80 cm",
    year: 2025,
    price: 2200,
    currency: "EUR",
    category: "Paintings",
    image: "/images/gallery/11.jpg",
    description:
      "Four faces — four stories — painted with warmth, precision, and pride. Traditional African textile patterns frame a group portrait that celebrates identity, belonging, and the ties that bind. A deeply personal commission brought to life.",
    available: false,
    featured: true,
  },
  {
    id: "the-elder",
    slug: "the-elder",
    title: "The Elder",
    medium: "Acrylic · gold leaf on canvas",
    dimensions: "60 × 80 cm",
    year: 2024,
    price: 2000,
    currency: "EUR",
    category: "Paintings",
    image: "/images/gallery/12.jpg",
    description:
      "A celebratory portrait of an elder at seventy — traditional agbada in deep green, surrounded by a gilded ornamental frame hand-painted in gold. Dignity, joy, and legacy rendered in paint and light.",
    available: false,
  },
  {
    id: "dark-knights",
    slug: "dark-knights",
    title: "Dark Knights",
    medium: "Acrylic on denim · hand-painted jackets",
    dimensions: "Denim jacket · children's sizes",
    year: 2024,
    price: 650,
    currency: "EUR",
    category: "Paintings",
    image: "/images/gallery/13.jpg",
    description:
      "A paired commission: Batman commands the night on one jacket, Sonic charges through electricity on the other. Fully hand-painted denim — no two ever the same. Shown here on their owners.",
    available: false,
  },
  {
    id: "dark-knight-jacket",
    slug: "dark-knight-jacket",
    title: "Dark Knight Jacket",
    medium: "Acrylic on denim",
    dimensions: "Denim jacket · adult sizes available",
    year: 2024,
    price: 750,
    currency: "EUR",
    category: "Paintings",
    image: "/images/gallery/14.jpg",
    description:
      "Batman rises from Gotham in full drama — fire, shadow, and the city skyline painted across the back of a black denim jacket. Every stitch of the city is hand-painted. Commission yours in any character, any size.",
    available: true,
  },
  {
    id: "hustle",
    slug: "hustle",
    title: "Hustle",
    medium: "Acrylic on denim",
    dimensions: "Denim jacket · adult sizes available",
    year: 2024,
    price: 580,
    currency: "EUR",
    category: "Paintings",
    image: "/images/gallery/15.jpg",
    description:
      "Scrooge McDuck reimagined as a streetwear icon — chains, sunglasses, dollar signs, and attitude painted across a washed denim jacket. High-art meets street culture in one absurdly satisfying piece.",
    available: true,
  },
  {
    id: "rhapsody",
    slug: "rhapsody",
    title: "Rhapsody",
    medium: "Acrylic on fabric",
    dimensions: "T-shirt · sizes available",
    year: 2024,
    price: 320,
    currency: "EUR",
    category: "Paintings",
    image: "/images/gallery/16.jpg",
    description:
      "A woman's profile dissolves into a surreal headdress of piano keys, headphones, chains, and a red bird in flight — all hand-painted on a black T-shirt. Where music, art, and fashion become one.",
    available: true,
  },
];

export const staticCategories = [
  "Paintings",
  "Textile Art",
] as const;
