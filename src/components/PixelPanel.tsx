import type { ReactNode, HTMLAttributes } from "react";

type ShadowVariant = "green" | "purple" | "magenta";

const SHADOW_CLASS: Record<ShadowVariant, string> = {
  green: "pixel-shadow",
  purple: "pixel-shadow-purple",
  magenta: "pixel-shadow-magenta",
};

interface PixelPanelProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  shadow?: ShadowVariant;
  className?: string;
}

export default function PixelPanel({
  children,
  shadow = "green",
  className = "",
  ...rest
}: PixelPanelProps) {
  return (
    <div
      className={`bg-void-soft border-4 border-crt ${SHADOW_CLASS[shadow]} ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
}
