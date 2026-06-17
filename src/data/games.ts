export interface Game {
  id: string;
  title: string;
  tagline: string;
  description: string;
  genre: string;
  status: "Out Now" | "Early Access" | "Coming Soon";
  price: number;
  platforms: string[];
}

export const games: Game[] = [
  {
    id: "dungeon-bytes",
    title: "DUNGEON BYTES",
    tagline: "Every run writes its own save file.",
    description:
      "A procedurally-forged roguelike crawl through eight collapsing dungeon floors. Die, and the next descent rearranges the halls, the loot, and the monsters that remember your last build.",
    genre: "Roguelike Dungeon Crawler",
    status: "Out Now",
    price: 14.99,
    platforms: ["PC", "Switch"],
  },
  {
    id: "neon-drift",
    title: "NEON DRIFT",
    tagline: "Outrun the grid before it outruns you.",
    description:
      "A synthwave arcade racer set on glowing wireframe highways. Drift through six neon districts, dodge the data-storm chasing your bumper, and shave milliseconds off a leaderboard that never sleeps.",
    genre: "Arcade Racer",
    status: "Out Now",
    price: 12.99,
    platforms: ["PC", "PS5", "Xbox"],
  },
  {
    id: "starforge-legends",
    title: "STARFORGE LEGENDS",
    tagline: "Command the fleet. Forge the legend.",
    description:
      "A tactical space-shooter hybrid: pilot one ship in real-time skirmishes, then zoom out to command the fleet between battles. Built for players who want to fight and to plan.",
    genre: "Tactical Space Shooter",
    status: "Early Access",
    price: 19.99,
    platforms: ["PC"],
  },
];
