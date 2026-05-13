"use client";

import { clsx } from "clsx";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "outline";
  size?: "sm" | "md" | "lg";
}

export function Button({
  children,
  variant = "primary",
  size = "md",
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      className={clsx(
        "inline-flex items-center justify-center font-medium rounded-full transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed",
        {
          "bg-stone-900 text-white hover:bg-stone-700": variant === "primary",
          "bg-brand-500 text-white hover:bg-brand-600": variant === "secondary",
          "bg-transparent hover:bg-stone-100 text-stone-800": variant === "ghost",
          "border border-stone-900 text-stone-900 hover:bg-stone-900 hover:text-white":
            variant === "outline",
        },
        {
          "px-4 py-2 text-sm": size === "sm",
          "px-6 py-2.5 text-sm": size === "md",
          "px-8 py-3.5 text-base": size === "lg",
        },
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
