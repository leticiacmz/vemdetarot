"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outline" | "ghost" | "gold";
  size?: "default" | "sm" | "lg";
  asChild?: boolean;
  href?: string;
  target?: string;
  rel?: string;
}

export const Button: React.FC<ButtonProps> = ({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  href,
  target,
  rel,
  children,
  ...props
}) => {
  const isAnchor = Boolean(href || asChild);

  const base = cn(
    "inline-flex items-center justify-center font-body disabled:pointer-events-none disabled:opacity-50",
    className,
  );

  const variantClass = {
    default: "bg-purple-main text-white hover:bg-purple-dark transition-colors shadow-mystic",
    outline:
      "border border-purple-main text-purple-main bg-transparent hover:bg-purple-main hover:text-white transition-colors",
    ghost: "text-purple-main hover:bg-lilac-light transition-colors",
    gold:
      "bg-gold-soft text-purple-deep hover:bg-[#C9A75F] transition-colors shadow-soft",
  }[variant];

  const sizeClass = {
    default: "h-10 px-5 py-2.5 text-base font-medium rounded-full",
    sm: "h-9 px-4 text-sm font-medium rounded-full",
    lg: "h-11 px-7 py-3 text-base font-medium rounded-full",
  }[size];

  if (isAnchor) {
    return (
      <a
        className={cn(base, variantClass, sizeClass)}
        href={href}
        target={target}
        rel={rel}
        {...(props as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      className={cn(base, variantClass, sizeClass)}
      type="button"
      {...props}
    >
      {children}
    </button>
  );
};

Button.displayName = "Button";
