export interface SanityImage {
  _type: "image";
  asset: {
    _ref: string;
    _type: "reference";
  };
  alt?: string;
}

export interface Category {
  _id: string;
  name: string;
  slug: { current: string };
}

export interface Artwork {
  _id: string;
  title: string;
  slug: { current: string };
  price: number;
  images: SanityImage[];
  category: Category;
  medium: string;
  dimensions?: string;
  description?: string;
  sold: boolean;
  featured?: boolean;
  year?: number;
}

export interface Artist {
  _id: string;
  name: string;
  bio: string;
  statement?: string;
  photo?: SanityImage;
  instagram?: string;
  email?: string;
}

export interface CartItem {
  artworkId: string;
  title: string;
  price: number;
  image: string;
  slug: string;
  quantity: number;
}

export interface CartStore {
  items: CartItem[];
  addItem: (item: Omit<CartItem, "quantity">) => void;
  removeItem: (artworkId: string) => void;
  clearCart: () => void;
  totalItems: () => number;
  totalPrice: () => number;
}
