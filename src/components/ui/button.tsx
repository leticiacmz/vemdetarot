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
  shimmer?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  href,
  target,
  rel,
  shimmer = false,
  children,
  ...props
}) => {
  const isAnchor = Boolean(href || asChild);

  const base = cn(
    "inline-flex items-center justify-center font-body transition-all duration-200 ease-out hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50",
    className,
  );

  const variantClass = {
    default: "bg-purple-main text-white hover:bg-purple-dark transition-all duration-200 shadow-mystic",
    outline:
      "border border-purple-main text-purple-main bg-transparent hover:bg-purple-main hover:text-white transition-all duration-200",
    ghost: "text-purple-main hover:bg-lilac-light transition-all duration-200",
    gold:
      "bg-gold-soft text-purple-deep hover:bg-[#C9A75F] transition-all duration-200 shadow-soft",
  }[variant];

  const sizeClass = {
    default: "h-9 px-4 text-sm font-medium rounded-full",
    sm: "h-8 px-3 text-xs font-medium rounded-full",
    lg: "h-10 px-5 py-2.5 text-base font-medium rounded-full",
  }[size];

  const shimmerClass = shimmer
    ? "relative overflow-hidden isolation-isolate after:content-[''] after:absolute after:top-[-60%] after:left-[-45%] after:w-[34%] after:h-[220%] after:rotate-24 after:-translate-x-[180%] after:bg-gradient-to-r after:from-transparent after:via-white/20 after:to-transparent after:transition-transform after:duration-520 hover:after:translate-x-[520%]"
    : "";

  if (isAnchor) {
    return (
      <a
        className={cn(base, variantClass, sizeClass, shimmerClass)}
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
      className={cn(base, variantClass, sizeClass, shimmerClass)}
      type="button"
      {...props}
    >
      {children}
    </button>
  );
};

Button.displayName = "Button";
