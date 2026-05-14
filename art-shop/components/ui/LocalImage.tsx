"use client";

import Image from "next/image";
import { useState } from "react";

interface LocalImageProps {
  src: string;
  alt: string;
  fallbackGradient?: string;
  className?: string;
  fill?: boolean;
  width?: number;
  height?: number;
  priority?: boolean;
}

export function LocalImage({
  src,
  alt,
  fallbackGradient = "linear-gradient(135deg,#3b2a1a,#78716c)",
  className = "",
  fill,
  width,
  height,
  priority,
}: LocalImageProps) {
  const [errored, setErrored] = useState(false);

  if (errored) {
    return (
      <div
        className={`${className} w-full h-full`}
        style={{ background: fallbackGradient }}
        aria-label={alt}
      />
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill={fill}
      width={!fill ? width : undefined}
      height={!fill ? height : undefined}
      className={`object-cover ${className}`}
      priority={priority}
      onError={() => setErrored(true)}
    />
  );
}
