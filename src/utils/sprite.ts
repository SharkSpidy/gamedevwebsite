/**
 * Procedural pixel-sprite generator.
 *
 * PixelForge has no shipped art yet for every game and shop item, so instead
 * of dropping in generic grey boxes, every title is run through this
 * generator to "forge" a one-of-a-kind 8-bit sprite from its own name.
 * Same seed string -> same sprite, every time (no backend, no randomness
 * across renders) and the silhouette is mirrored left-to-right the way a
 * lot of NES-era enemy and item sprites were authored.
 */

export const ACCENT_PALETTE = [
  "#39ff14", // crt green
  "#b026ff", // neon purple
  "#ff2079", // arcade magenta
  "#ffb000", // coin amber
] as const;

export interface PixelCell {
  x: number;
  y: number;
  color: string;
}

function hashSeed(seed: string): number {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function makeRng(seed: number) {
  let state = seed === 0 ? 1 : seed;
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

/**
 * Generates a symmetric grid of filled pixel cells for the given seed.
 * @param seed any stable string — a game title, SKU, or job role works well
 * @param gridSize number of cells per side (default 10)
 * @param density roughly what fraction of half-grid cells get switched on
 */
export function generateSprite(
  seed: string,
  gridSize = 10,
  density = 0.46
): { cells: PixelCell[]; primary: string; accent: string } {
  const h = hashSeed(seed);
  const rng = makeRng(h);

  const primary = ACCENT_PALETTE[h % ACCENT_PALETTE.length];
  let accentIndex = (h >>> 4) % ACCENT_PALETTE.length;
  if (ACCENT_PALETTE[accentIndex] === primary) {
    accentIndex = (accentIndex + 1) % ACCENT_PALETTE.length;
  }
  const accent = ACCENT_PALETTE[accentIndex];

  const half = Math.ceil(gridSize / 2);
  const cells: PixelCell[] = [];

  for (let y = 0; y < gridSize; y++) {
    // keep the top and bottom rows a little sparser so sprites read as
    // "creatures" or "items" rather than solid blocks
    const rowBias = y === 0 || y === gridSize - 1 ? 0.65 : 1;
    for (let x = 0; x < half; x++) {
      const roll = rng();
      if (roll < density * rowBias) {
        const isAccent = rng() > 0.78;
        const color = isAccent ? accent : primary;
        cells.push({ x, y, color });
        const mirroredX = gridSize - 1 - x;
        if (mirroredX !== x) {
          cells.push({ x: mirroredX, y, color });
        }
      }
    }
  }

  return { cells, primary, accent };
}
