import type { Tone } from "@pxlkit/ui-kit/common";

export type MediaOrientation = "landscape" | "portrait";

export interface GameMediaItem {
  /** Optional unique ID (auto-generated if omitted). */
  id?: string;
  type: "video" | "image";
  src: string;
  /** Video thumbnail image (optional for `type: "image"` — defaults to `src`; optional for videos). */
  poster?: string;
  /** Optional short thumbnail label (auto-defaults to `"Video Demo"` or `"Shot 01"`). */
  label?: string;
  /** Optional caption shown in bottom bar (defaults to `label`). */
  caption?: string;
  /** Optional per-item override; defaults to the project's `mediaOrientation`. */
  orientation?: MediaOrientation;
}

/**
 * Each media entry can be:
 * - a `GameMediaItem` object (for your 1 video demo or labeled screenshots), OR
 * - a plain screenshot path string like `"/games/game-01/shot-01.png"` for quick bulk screenshots.
 */
export type GameMediaEntry = GameMediaItem | string;

export interface ResolvedGameMediaItem {
  id: string;
  type: "video" | "image";
  src: string;
  poster: string;
  label: string;
  caption: string;
  orientation: MediaOrientation;
}

export interface GameTheme {
  bgBase: string;
  pixelIdle: string;
  pixelWave: string;
  pixelGlow: string;
  accentHex: string;
  secondaryHex: string;
  pxlTone: Tone;
}

export interface GameDownloadItem {
  label: string;
  url: string;
  meta?: string;
  /** Optional: force HTML `download` attribute (auto-enabled for local `/...` file paths). */
  directDownload?: boolean;
}

export interface GameProject {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  genre: string;
  engine: string;
  year: string;
  role: string;
  teamInfo?: string;
  theme: GameTheme;
  summary: string;
  features: string[];
  /** Leave empty (`""`) or omit to hide the primary link button. */
  liveUrl?: string;
  liveLabel?: string;
  /** Leave empty (`""`) or omit to hide the GitHub button. */
  sourceUrl?: string;
  sourceLabel?: string;
  /** Optional dropdown trigger label (defaults to `"Downloads"`). */
  downloadsLabel?: string;
  /** Optional list of downloadable files; renders a Downloads dropdown only when non-empty. */
  downloads?: GameDownloadItem[];
  /** Gameplay monitor orientation: `"landscape"` (16:9, default) or `"portrait"` (9:16). */
  mediaOrientation?: MediaOrientation;
  /** Put your 1 video demo first, then as many screenshots as you like (objects or plain path strings). */
  media: GameMediaEntry[];
}

export function resolveGameMedia(game: GameProject): ResolvedGameMediaItem[] {
  const defaultOrientation: MediaOrientation =
    game.mediaOrientation ?? "landscape";
  let videoCount = 0;
  let imageCount = 0;

  return game.media.map((entry, idx) => {
    const item: GameMediaItem =
      typeof entry === "string" ? { type: "image", src: entry } : entry;

    const isVideo = item.type === "video";
    if (isVideo) {
      videoCount += 1;
    } else {
      imageCount += 1;
    }

    const defaultLabel = isVideo
      ? videoCount === 1
        ? "Video Demo"
        : `Video ${String(videoCount).padStart(2, "0")}`
      : `Shot ${String(imageCount).padStart(2, "0")}`;

    const label = item.label?.trim() || defaultLabel;
    const caption =
      item.caption?.trim() ||
      (item.label?.trim()
        ? item.label.trim()
        : isVideo
          ? "Gameplay Video Demo"
          : `Screenshot ${String(imageCount).padStart(2, "0")}`);

    const src = item.src.trim();
    const poster = item.poster?.trim() || (!isVideo ? src : "");

    return {
      id: item.id?.trim() || `${game.id}-media-${idx + 1}`,
      type: item.type,
      src,
      poster,
      label,
      caption,
      orientation: item.orientation ?? defaultOrientation,
    };
  });
}

/**
 * 4 Game Projects showcased on `/`.
 * - Edit titles, bullet descriptions, links, and drop real `.mp4` / `.png` files into `public/games/`.
 * - Set `sourceUrl: ""` (or omit it) to hide the GitHub button cleanly; same for `liveUrl`.
 * - Add `downloads: [...]` on a project to display a Downloads dropdown menu.
 * - Set `mediaOrientation: "portrait"` or `"landscape"` per project (or `orientation` per media item).
 * - In `media`, put 1 `{ type: "video", ... }` demo followed by as many screenshots as you want
 *   (either `{ type: "image", src, label, caption }` or just `"/games/game-01/shot-01.png"`).
 */
export const gameProjects: GameProject[] = [
  {
    id: "game-01",
    index: "01",
    title: "XEVYRA",
    subtitle: "Multi-Mode Sci-Fi Mobile Puzzle",
    genre: "2D Puzzle / Endless Runner",
    engine: "Unity · C#",
    year: "2026",
    role: "Solo Developer",
    theme: {
      bgBase: "#03070D",
      pixelIdle: "#071829",
      pixelWave: "#0E3152",
      pixelGlow: "#00E5FF",
      accentHex: "#00E5FF",
      secondaryHex: "#8CEBFF",
      pxlTone: "cyan",
    },
    summary:
      "A multi-mode sci-fi mobile puzzle game built around deterministic slide-until-wall movement, tactical hazards, and modular power-ups. Features a 20-level campaign, live-ops events, and an endless stitched-room maze runner with full mobile monetization.",
    features: [
      "Multi-Mode Gameplay: Built a 20-level campaign, live-ops events, and an endless maze runner streaming 4-way stitched rooms with synchronous Tilemap merging.",
      "Deterministic Grid Physics: Implemented slide-until-wall movement with velocity tiers, turn input buffering, and priority-ordered cell interaction resolution.",
      "Modular Mechanics & Power-Ups: Engineered 6 upgradeable abilities, interactive blocks, timed hazards, and patrol drones backed by ScriptableObject data configs.",
      "Economy & Retention Loops: Developed an atomic dual-currency economy, 44 missions, 9 achievements, cosmetic skins, and pity-based loot packs.",
      "Monetization & Analytics: Integrated Unity IAP v5, Google AdMob rewarded and interstitial ads with UMP GDPR consent, and 35 Firebase Analytics events.",
      "Mobile Optimization & Persistence: Applied Object Pooling to streaming room entities, VFX, and audio sources, paired with non-alloc Physics2D and HMAC-signed slide-deferred JSON saves.",
    ],
    liveUrl: "https://fakecomet.itch.io/xevyra",
    liveLabel: "Play on Itch.io",
    sourceUrl: "",
    sourceLabel: "GitHub",
    mediaOrientation: "portrait",
    media: [
      {
        id: "g1-demo",
        type: "video",
        src: "/games/game-01/demo.mp4",
        poster: "/games/game-01/demo-poster.jpg",
        label: "Video Demo",
        caption:
          "Gameplay Demo — Slide-until-wall physics, power-ups & endless room streaming",
      },
      {
        id: "g1-shot-1",
        type: "image",
        src: "/games/game-01/shot-01.png",
        label: "Lab Hub",
        caption:
          "Lab Hub — Sci-fi orbital menu, dual-currency HUD, missions & progression tabs",
      },
      {
        id: "g1-shot-2",
        type: "image",
        src: "/games/game-01/shot-02.png",
        label: "Maze Gameplay",
        caption:
          "Maze Gameplay — Deterministic grid navigation, star rating & active power-up bar",
      },
      {
        id: "g1-shot-3",
        type: "image",
        src: "/games/game-01/shot-03.png",
        label: "Slide Physics",
        caption:
          "Slide Physics — High-speed velocity trail, coin collection & tactical wall stops",
      },
    ],
  },
  {
    id: "game-02",
    index: "02",
    title: "ECHOES",
    subtitle: "Roguelite Combat & Evolution",
    genre: "2D Action Roguelite",
    engine: "Unity · C#",
    year: "2026",
    role: "Solo Developer",
    theme: {
      bgBase: "#07030D",
      pixelIdle: "#18092B",
      pixelWave: "#2E1252",
      pixelGlow: "#B86BFF",
      accentHex: "#B86BFF",
      secondaryHex: "#DFB8FF",
      pxlTone: "purple",
    },
    summary:
      "A 2D action roguelite focused on combat progression and build customization. Players collect Echoes and Relics, explore branching paths, and develop combat synergies throughout each run.",
    features: [
      "Combat Systems: Developed modular player combat, damage handling, health, and weapon interactions.",
      "Enemy AI: Implemented enemy behavior, including detection, movement, attacks, and evolution.",
      "Echo System: Built a modular framework for combat modifiers and elemental effects.",
      "Relic System: Developed passive item effects and stat modifications to support different character builds.",
      "Procedural Level Generation: Implemented room-based generation and runtime map population.",
      "Branching Progression: Designed a node-based path system with different encounters and challenges.",
      "Game Systems: Worked on inventory, item drops, pickups, resource management, and gameplay feedback.",
    ],
    liveUrl: "https://fakecomet.itch.io/echoes",
    liveLabel: "Play on Itch.io",
    sourceUrl: "",
    sourceLabel: "GitHub",
    mediaOrientation: "landscape",
    media: [
      {
        id: "g2-demo",
        type: "video",
        src: "/games/game-02/demo.mp4",
        poster: "/games/game-02/demo-poster.jpg",
        label: "Video Demo",
        caption:
          "Gameplay Demo — 2D action roguelite combat, Echoes, Relics & enemy evolution",
      },
      {
        id: "g2-shot-1",
        type: "image",
        src: "/games/game-02/shot-01.png",
        label: "Title Screen",
        caption:
          "Title Screen — Atmospheric pixel-art ruins & main menu presentation",
      },
      {
        id: "g2-shot-2",
        type: "image",
        src: "/games/game-02/shot-02.png",
        label: "Dungeon Combat",
        caption:
          "Dungeon Combat — Procedural room minimap, Echo ability slots & combat HUD",
      },
      {
        id: "g2-shot-3",
        type: "image",
        src: "/games/game-02/shot-03.png",
        label: "Branching Map",
        caption:
          "Branching Map — Node-based run progression through The Abyss",
      },
    ],
  },
  {
    id: "game-03",
    index: "03",
    title: "ETERNAL KING",
    subtitle: "Offline RPG Systems",
    genre: "RPG / Strategy",
    engine: "Unity · C#",
    year: "2026",
    role: "Unity Developer",
    teamInfo: "Team Project · 2 Developers",
    theme: {
      bgBase: "#0A0702",
      pixelIdle: "#241705",
      pixelWave: "#422A09",
      pixelGlow: "#FFB800",
      accentHex: "#FFB800",
      secondaryHex: "#FFE17D",
      pxlTone: "gold",
    },
    summary:
      "An offline adaptation of a multiplayer RPG, converting selected online gameplay systems into a local single-player experience. The project focuses on offline architecture, gameplay integration, and AI-controlled opponents.",
    features: [
      "Offline Backend Architecture: Worked on the local backend architecture, including request routing and offline data handling.",
      "Debugging & Troubleshooting: Investigated and fixed bugs across existing gameplay systems and integrations.",
      "AI Behavior: Modified existing AI behavior to support offline gameplay.",
      "Guild AI Bot: Developed a bot generation algorithm that combines player data with random seeds to create AI-controlled opponents for the Guild mode.",
      "Automated Skill Usage: Implemented automatic skill usage, allowing bots to use available skills during combat.",
    ],
    liveUrl: "https://github.com/lightvu25",
    liveLabel: "Play on Google Play",
    sourceUrl: "",
    sourceLabel: "GitHub",
    mediaOrientation: "portrait",
    media: [
      {
        id: "g3-demo",
        type: "video",
        src: "/games/game-03/demo.mp4",
        poster: "/games/game-03/demo-poster.jpg",
        label: "Video Demo",
        caption:
          "Gameplay Demo — Offline RPG systems, Guild AI opponents & automated combat",
      },
      {
        id: "g3-shot-1",
        type: "image",
        src: "/games/game-03/shot-01.png",
        label: "Arena Combat",
        caption:
          "Arena Combat — Turn-based squad battles with automated AI skill usage",
      },
      {
        id: "g3-shot-2",
        type: "image",
        src: "/games/game-03/shot-02.png",
        label: "Journey Mode",
        caption:
          "Journey Mode — Stage exploration, encounters & auto-battle progression",
      },
      {
        id: "g3-shot-3",
        type: "image",
        src: "/games/game-03/shot-03.png",
        label: "Castle Rooms",
        caption:
          "Castle Rooms — Throne Room, Dynasty & Diplomacy Room management",
      },
      {
        id: "g3-shot-4",
        type: "image",
        src: "/games/game-03/shot-04.png",
        label: "Kingdom Economy",
        caption:
          "Kingdom Economy — Field & Village resource production and boost loops",
      },
      {
        id: "g3-shot-5",
        type: "image",
        src: "/games/game-03/shot-05.png",
        label: "Guild Directory",
        caption:
          "Guild Directory — Offline Guild system populated with seeded AI guilds",
      },
      {
        id: "g3-shot-6",
        type: "image",
        src: "/games/game-03/shot-06.png",
        label: "Guild War Map",
        caption:
          "Guild War Map — Territory conquest map & seeded Guild AI bot battles",
      },
      {
        id: "g3-shot-7",
        type: "image",
        src: "/games/game-03/shot-07.png",
        label: "Recruitment Hall",
        caption:
          "Recruitment Hall — Worker's Hall & Matchmaker's House unit roster",
      },
    ],
  },
  {
    id: "game-04",
    index: "04",
    title: "ADHD SQUAD: DUNGEON MASTERS",
    subtitle: "3D Action Dungeon",
    genre: "3D Action / Adventure",
    engine: "Cocos Creator 3.8.8 · TypeScript",
    year: "2026",
    role: "Solo Developer",
    theme: {
      bgBase: "#0B0305",
      pixelIdle: "#26070E",
      pixelWave: "#470D1A",
      pixelGlow: "#FF4D6D",
      accentHex: "#FF4D6D",
      secondaryHex: "#FF99AC",
      pxlTone: "red",
    },
    summary:
      "A 3D action dungeon prototype featuring real-time combat, enemy encounters, and interactive environmental hazards. Players dodge attacks and use time manipulation abilities to survive dangerous encounters.",
    features: [
      "Player Controls: Implemented player movement, touch controls, and combat input.",
      "Enemy AI: Developed enemy behavior with detection, pursuit, attack telegraphing, striking, recovery, and death states.",
      "Combat & Dodge: Implemented combat interactions, projectile handling, and dodge mechanics.",
      "Time Freeze: Developed an ability that temporarily stops enemy and hazard behavior.",
      "Environmental Hazards: Created configurable hazards with movement, rotation, slamming, and timed activation.",
      "Object Pooling: Implemented a reusable object pooling system for runtime object management.",
      "Gameplay Management: Developed game states, victory and defeat handling, retry flow, and combat UI.",
      "Combat Feedback: Integrated camera follow, camera shake, and skeletal animation handling.",
    ],
    sourceUrl: "",
    sourceLabel: "GitHub",
    downloadsLabel: "Downloads",
    downloads: [
      {
        label: "ADHD Dungeon Demo v1.0",
        url: "/games/game-04/downloads/adhd-demo_1.0.html",
        meta: "Playable HTML · 9.0 MB",
      },
      {
        label: "ADHD Mage v2.0",
        url: "/games/game-04/downloads/adhd-mage-20.html",
        meta: "Playable HTML · 4.8 MB",
      },
      {
        label: "AppLovin Playable — Mage",
        url: "/games/game-04/downloads/261216_AppLovin_adhd-mage.html",
        meta: "Playable HTML · 3.4 MB",
      },
      {
        label: "Lucky Chests Mage",
        url: "/games/game-04/downloads/LuckyChetsMage-HTML.html",
        meta: "Playable HTML · 4.8 MB",
      },
    ],
    mediaOrientation: "portrait",
    media: [
      {
        id: "g4-demo",
        type: "video",
        src: "/games/game-04/demo.mp4",
        poster: "/games/game-04/demo-poster.jpg",
        label: "Video Demo",
        caption:
          "Gameplay Demo — 3D dungeon action, Mage spells, portal progression & combat",
      },
      {
        id: "g4-shot-1",
        type: "image",
        src: "/games/game-04/shot-01.png",
        label: "Skill Selection",
        caption:
          "Skill Selection — Choose from 6 elemental Mage abilities before entering battle",
      },
      {
        id: "g4-shot-2",
        type: "image",
        src: "/games/game-04/shot-02.png",
        label: "Dungeon Combat",
        caption:
          "Dungeon Combat — Real-time 3D combat against skeleton waves & spell VFX",
      },
      {
        id: "g4-shot-3",
        type: "image",
        src: "/games/game-04/shot-03.png",
        label: "Skeleton King",
        caption:
          "Skeleton King — Boss encounter with horde waves & health bar HUD",
      },
      {
        id: "g4-shot-4",
        type: "image",
        src: "/games/game-04/shot-04.png",
        label: "Spell Effects",
        caption:
          "Spell Effects — AoE bursts, enemy health bars & floating damage numbers",
      },
      {
        id: "g4-shot-5",
        type: "image",
        src: "/games/game-04/shot-05.png",
        label: "Horde Action",
        caption:
          "Horde Action — Multi-hit crit combos & courtyard dodge maneuvers",
      },
    ],
  },
];
