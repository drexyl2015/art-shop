"use client";

import { useCartStore } from "@/lib/store/cart";
import { Button } from "@/components/ui/Button";
import { ShoppingBag, Check } from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";
import type { Artwork } from "@/types";

interface AddToCartButtonProps {
  artwork: Artwork;
  imageUrl: string;
}

export function AddToCartButton({ artwork, imageUrl }: AddToCartButtonProps) {
  const { addItem, items } = useCartStore();
  const [added, setAdded] = useState(false);
  const isInCart = items.some((i) => i.artworkId === artwork._id);

  function handleAdd() {
    addItem({
      artworkId: artwork._id,
      title: artwork.title,
      price: artwork.price,
      image: imageUrl,
      slug: artwork.slug.current,
    });
    setAdded(true);
    toast.success(`"${artwork.title}" added to cart`);
    setTimeout(() => setAdded(false), 2000);
  }

  return (
    <Button
      variant="primary"
      size="lg"
      onClick={handleAdd}
      disabled={isInCart}
      className="w-full gap-2"
    >
      {isInCart || added ? (
        <>
          <Check className="w-4 h-4" /> In your cart
        </>
      ) : (
        <>
          <ShoppingBag className="w-4 h-4" /> Add to Cart
        </>
      )}
    </Button>
  );
}
