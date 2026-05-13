"use client";

import { clsx } from "clsx";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "category" | "sold" | "featured";
  className?: string;
}

export function Badge({ children, variant = "category", className }: BadgeProps) {
  return (
    <span
      className={clsx(
        "inline-block text-xs font-medium uppercase tracking-wider px-3 py-1 rounded-full",
        {
          "bg-brand-100 text-brand-700": variant === "category",
          "bg-red-100 text-red-600": variant === "sold",
          "bg-amber-100 text-amber-700": variant === "featured",
        },
        className
      )}
    >
      {children}
    </span>
  );
}
