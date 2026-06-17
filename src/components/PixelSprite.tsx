import { generateSprite } from "../utils/sprite";

interface PixelSpriteProps {
  seed: string;
  gridSize?: number;
  className?: string;
  /** px size of the rendered square; sprite stays crisp at any scale */
  pixelSize?: number;
}

/**
 * Renders a deterministic, mirrored pixel-art sprite as inline SVG.
 * Used as the placeholder artwork everywhere the studio needs a stand-in
 * for game covers, shop items, and gallery pieces.
 */
export default function PixelSprite({
  seed,
  gridSize = 10,
  className = "",
  pixelSize,
}: PixelSpriteProps) {
  const { cells } = generateSprite(seed, gridSize);
  const style = pixelSize ? { width: pixelSize, height: pixelSize } : undefined;

  return (
    <svg
      viewBox={`0 0 ${gridSize} ${gridSize}`}
      shapeRendering="crispEdges"
      className={className}
      style={style}
      role="img"
      aria-label={`Pixel sprite for ${seed}`}
    >
      <rect width={gridSize} height={gridSize} fill="var(--color-void-soft)" />
      {cells.map((cell, i) => (
        <rect
          key={i}
          x={cell.x}
          y={cell.y}
          width={1}
          height={1}
          fill={cell.color}
        />
      ))}
    </svg>
  );
}
