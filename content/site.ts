// ─────────────────────────────────────────────────────────────
//  Edit this file to make the site yours. Everything on the page
//  (name, bio, projects, links) comes from here.
// ─────────────────────────────────────────────────────────────

export type Category = "video" | "web" | "design";

export type Project = {
  title: string;
  category: Category;
  description: string;
  year: string;
  tags: string[];
  /** Where the card links: a YouTube/TikTok/Instagram link, live site, GitHub repo, Behance… */
  href?: string;
  /** Optional image in /public, e.g. "/work/my-clip.jpg". Without one, a gradient is shown. */
  thumbnail?: string;
  /** Show this project bigger at the top of the grid. */
  featured?: boolean;
};

export const site = {
  name: "Clip Flow",
  role: "Video editor · Short-form clips · Reels",
  tagline: "I edit clips that stop the scroll and keep people watching to the last second.",
  location: "Your City",
  email: "you@example.com",
  available: true, // shows the "Open to work" badge

  about: [
    "I'm a creator obsessed with short-form video and what AI can do for it. Clip Flow is where I turn ideas into scroll-stopping clips: product showcases, promos and social content built for TikTok, Reels and YouTube Shorts.",
    "I help businesses show up where their customers actually scroll. Fast turnarounds, strong hooks, clean edits, and AI-powered visuals that make a brand look bigger than its budget.",
    "If you've got a product, a brand or an idea that needs clips, let's make something people stop for.",
  ],
  socials: [
    { label: "YouTube", href: "https://youtube.com/" },
    { label: "TikTok", href: "https://tiktok.com/" },
    { label: "Instagram", href: "https://instagram.com/" },
  ],
};

export const projects: Project[] = [
  {
    title: "Highlight Reel 2026",
    category: "video",
    description: "A fast-cut montage of the year's best moments, edited for vertical and widescreen.",
    year: "2026",
    tags: ["Editing", "Color", "Sound design"],
    href: "#",
    featured: true,
  },
  {
    title: "Short-form Clip Series",
    category: "video",
    description: "A run of 30-second clips with captions and hooks built for retention.",
    year: "2025",
    tags: ["Shorts", "Captions", "Hooks"],
    href: "#",
  },
];
