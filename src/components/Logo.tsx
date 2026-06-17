interface LogoProps {
  className?: string;
  showWordmark?: boolean;
}

export default function Logo({ className = "", showWordmark = true }: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <svg
        viewBox="0 0 16 16"
        shapeRendering="crispEdges"
        className="w-7 h-7 shrink-0"
        aria-hidden="true"
      >
        <rect width="16" height="16" fill="transparent" />
        <g fill="var(--color-crt)">
          <rect x="7" y="1" width="2" height="1" />
          <rect x="6" y="2" width="4" height="1" />
          <rect x="5" y="3" width="6" height="1" />
          <rect x="4" y="4" width="8" height="1" />
          <rect x="4" y="5" width="8" height="1" />
          <rect x="4" y="6" width="8" height="1" />
          <rect x="5" y="7" width="6" height="1" />
          <rect x="6" y="8" width="4" height="1" />
        </g>
        <g fill="var(--color-magenta)">
          <rect x="7" y="2" width="2" height="1" />
          <rect x="6" y="5" width="1" height="1" />
          <rect x="9" y="5" width="1" height="1" />
        </g>
      </svg>
      {showWordmark && (
        <span className="font-display text-xs sm:text-sm text-paper whitespace-nowrap">
          PIXEL<span className="text-crt">FORGE</span>
        </span>
      )}
    </span>
  );
}
