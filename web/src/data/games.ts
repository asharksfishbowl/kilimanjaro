export type GameStatus = "playable" | "coming-soon" | "prototype";

export type GameItem = {
  id: string;
  title: string;
  tagline: string;
  description: string;
  status: GameStatus;
  stack: string[];
  accent: string;
  /** Live play URL when hosted beside this site. */
  playUrl: string | null;
  /** Secondary link (repo, wiki, recordings, …). */
  href: string | null;
  /** Button label for `href` (defaults to Repo). */
  hrefLabel?: string;
  year: number;
};

/** Curated Fishbowl games shelf — playable builds + titles in the lab. */
export const GAMES: GameItem[] = [
  {
    id: "fighter-rpg",
    title: "Fighter RPG Showdown 3D",
    tagline: "2.5D arcade brawler · empire map",
    description:
      "Neon Street-Fighter-style bouts with shark fighters, RPG leveling, and an empire map. Claim tiles, spend STR / DEX / CON / SPI, and clear the board.",
    status: "playable",
    stack: ["Three.js", "TypeScript", "Vite"],
    accent: "#ffd400",
    playUrl: "/arena/",
    href: "https://github.com/asharksfishbowl/fighter-rpg-showdown-3d",
    year: 2026,
  },
  {
    id: "arena-rpg",
    title: "Arena RPG",
    tagline: "Arena combat · progression lab",
    description:
      "C++ arena fighter RPG from the Fishbowl lab — deeper combat systems and progression loops on the way to a public build.",
    status: "coming-soon",
    stack: ["C++", "RPG"],
    accent: "#ff2bd6",
    playUrl: null,
    href: null,
    year: 2025,
  },
  {
    id: "namec",
    title: "N.A.M.E.C",
    tagline: "Co-op fantasy survival · UE5",
    description:
      "Up to four players in split-screen or LAN explore one hand-authored world, dig and build, craft through Jobs, trade with six race kingdoms, and fight Souls-like bosses.",
    status: "prototype",
    stack: ["Unreal Engine 5", "C++", "Co-op"],
    accent: "#2de2e6",
    playUrl: null,
    href: "https://namec-wiki.azurewebsites.net/recordings/",
    hrefLabel: "Recordings",
    year: 2026,
  },
];
