export type ShopCategory = "Games" | "Merch";

export interface ShopItem {
  id: string;
  name: string;
  category: ShopCategory;
  price: number;
  blurb: string;
}

export const shopItems: ShopItem[] = [
  {
    id: "dungeon-bytes",
    name: "Dungeon Bytes",
    category: "Games",
    price: 14.99,
    blurb: "Roguelike dungeon crawler. PC & Switch.",
  },
  {
    id: "neon-drift",
    name: "Neon Drift",
    category: "Games",
    price: 12.99,
    blurb: "Synthwave arcade racer. PC, PS5 & Xbox.",
  },
  {
    id: "starforge-legends",
    name: "Starforge Legends",
    category: "Games",
    price: 19.99,
    blurb: "Tactical space shooter. Early Access on PC.",
  },
  {
    id: "logo-tee",
    name: "PixelForge Logo Tee",
    category: "Merch",
    price: 24.0,
    blurb: "Heavyweight cotton. Flame-and-anvil chest print.",
  },
  {
    id: "neon-drift-vinyl",
    name: "Neon Drift OST — Vinyl",
    category: "Merch",
    price: 29.99,
    blurb: "Double LP, glow-in-the-dark pressing.",
  },
  {
    id: "enamel-pin-set",
    name: "Enamel Pin Set (3-pack)",
    category: "Merch",
    price: 9.99,
    blurb: "One pin per flagship title. Hard enamel, sharp edges.",
  },
  {
    id: "concept-art-poster",
    name: "Dungeon Bytes Poster",
    category: "Merch",
    price: 15.0,
    blurb: "18x24in print of the floor-three concept art.",
  },
  {
    id: "wrist-rest",
    name: "Pixel Anvil Wrist Rest",
    category: "Merch",
    price: 18.0,
    blurb: "Memory foam, molded into our forge mascot.",
  },
];
