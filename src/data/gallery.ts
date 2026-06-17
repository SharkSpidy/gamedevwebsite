export type GalleryCategory = "Concept Art" | "Screenshot" | "Character Sprite";

export interface GalleryItem {
  id: string;
  title: string;
  game: string;
  category: GalleryCategory;
}

export const galleryItems: GalleryItem[] = [
  { id: "ca-1", title: "Floor Three — Throne Hall", game: "Dungeon Bytes", category: "Concept Art" },
  { id: "ca-2", title: "District Six Skyline", game: "Neon Drift", category: "Concept Art" },
  { id: "ca-3", title: "Flagship Bridge Interior", game: "Starforge Legends", category: "Concept Art" },
  { id: "ca-4", title: "Collapsing Floor Study", game: "Dungeon Bytes", category: "Concept Art" },

  { id: "ss-1", title: "Boss Encounter — The Rustlord", game: "Dungeon Bytes", category: "Screenshot" },
  { id: "ss-2", title: "Drift Through District Four", game: "Neon Drift", category: "Screenshot" },
  { id: "ss-3", title: "Fleet Command Overlay", game: "Starforge Legends", category: "Screenshot" },
  { id: "ss-4", title: "Loot Vault, Floor Five", game: "Dungeon Bytes", category: "Screenshot" },

  { id: "cs-1", title: "Player Sprite — Wanderer", game: "Dungeon Bytes", category: "Character Sprite" },
  { id: "cs-2", title: "Rival Racer — Vex", game: "Neon Drift", category: "Character Sprite" },
  { id: "cs-3", title: "Squad Pilot — Orin", game: "Starforge Legends", category: "Character Sprite" },
  { id: "cs-4", title: "Enemy — Static Hound", game: "Neon Drift", category: "Character Sprite" },
];
