export interface Job {
  id: string;
  role: string;
  department: string;
  type: string;
  location: string;
  summary: string;
  responsibilities: string[];
}

export const jobs: Job[] = [
  {
    id: "pixel-artist",
    role: "Pixel Artist",
    department: "Art",
    type: "Full-time",
    location: "Remote",
    summary:
      "Draw the sprites, tilesets, and UI chrome players will stare at for hundreds of hours. You'll work across all three flagship titles.",
    responsibilities: [
      "Produce character, enemy, and environment sprites at low resolution without losing readability",
      "Maintain a consistent palette and silhouette language across titles",
      "Collaborate with engineering on sprite sheets, animation timing, and tile-based level art",
    ],
  },
  {
    id: "unity-developer",
    role: "Unity Developer",
    department: "Engineering",
    type: "Full-time",
    location: "Remote",
    summary:
      "Build and ship gameplay systems in Unity/C#, mostly on Dungeon Bytes' procedural generation and combat code.",
    responsibilities: [
      "Implement gameplay systems, tools, and editor utilities in C#",
      "Profile and optimize for low-end hardware and the Switch",
      "Pair with designers to prototype mechanics quickly and iterate",
    ],
  },
  {
    id: "sound-designer",
    role: "Sound Designer",
    department: "Audio",
    type: "Contract",
    location: "Remote",
    summary:
      "Compose chiptune-adjacent scores and design crunchy 8-bit sound effects for Neon Drift and Starforge Legends.",
    responsibilities: [
      "Compose original music that blends retro synth textures with modern mixing",
      "Design and implement SFX in-engine using FMOD or Wwise",
      "Work with the art team to keep audio and visual feedback in sync",
    ],
  },
  {
    id: "gameplay-writer",
    role: "Gameplay Writer",
    department: "Narrative",
    type: "Part-time",
    location: "Remote",
    summary:
      "Write the item flavor text, dungeon lore fragments, and fleet-command dialogue that give our worlds a voice.",
    responsibilities: [
      "Write concise, characterful in-game text within strict UI character limits",
      "Maintain a lore bible across all three titles",
      "Review localization drafts for tone consistency",
    ],
  },
  {
    id: "qa-tester",
    role: "QA Tester / Bug Hunter",
    department: "Quality Assurance",
    type: "Full-time",
    location: "Hybrid — Austin, TX",
    summary:
      "Break our games before players do. You'll run structured test passes and file the bug reports engineering actually wants to read.",
    responsibilities: [
      "Execute test plans across PC, console, and Switch builds",
      "File clear, reproducible bug reports with logs and capture footage",
      "Track regressions across patch cycles and pre-release builds",
    ],
  },
];
