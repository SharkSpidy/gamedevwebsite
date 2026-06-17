import { Link } from "react-router-dom";
import type { ReactNode, ButtonHTMLAttributes } from "react";

type Variant = "green" | "purple" | "magenta" | "amber";

const VARIANT_STYLES: Record<Variant, { bg: string; border: string; text: string; shadow: string }> = {
  green: {
    bg: "bg-crt",
    border: "border-crt",
    text: "text-void",
    shadow: "pixel-shadow",
  },
  purple: {
    bg: "bg-purple-bright",
    border: "border-purple-bright",
    text: "text-void",
    shadow: "pixel-shadow-purple",
  },
  magenta: {
    bg: "bg-magenta",
    border: "border-magenta",
    text: "text-void",
    shadow: "pixel-shadow-magenta",
  },
  amber: {
    bg: "bg-amber",
    border: "border-amber",
    text: "text-void",
    shadow: "pixel-shadow",
  },
};

interface PixelButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: Variant;
  to?: string;
  href?: string;
  className?: string;
}

export default function PixelButton({
  children,
  variant = "green",
  to,
  href,
  className = "",
  ...rest
}: PixelButtonProps) {
  const v = VARIANT_STYLES[variant];
  const classes = `inline-block font-display text-xs sm:text-sm uppercase px-5 py-3 border-4 ${v.border} ${v.bg} ${v.text} ${v.shadow} pixel-press transition-transform duration-75 ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  );
}
