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
  /** YouTube video ID (the part after watch?v= or /shorts/). Shows a playable vertical embed. */
  youtubeId?: string;
  /** Show this project bigger at the top of the grid. */
  featured?: boolean;
};

export const site = {
  name: "Clip Flow",
  role: "Video editor · Short-form clips · Reels",
  tagline: "I edit clips that stop the scroll and keep people watching to the last second.",
  email: "getclipflowstudio@gmail.com",
  available: true, // shows the "Open to work" badge

  about: [
    "I'm a creator obsessed with short-form video and what AI can do for it. Clip Flow is where I turn ideas into scroll-stopping clips: product showcases, promos and social content built for TikTok, Reels and YouTube Shorts.",
    "I help businesses show up where their customers actually scroll. Fast turnarounds, strong hooks, clean edits, and AI-powered visuals that make a brand look bigger than its budget.",
    "If you've got a product, a brand or an idea that needs clips, let's make something people stop for.",
  ],
  services: [
    {
      name: "Video Editing",
      price: "$25",
      per: "per clip",
      blurb: "You film it, I make it hit. Send me your raw footage and I'll turn it into polished, scroll-stopping clips ready to post.",
      points: ["Hooks, cuts and pacing", "Captions and sound design", "Formatted for TikTok, Reels and Shorts"],
    },
    {
      name: "TikTok Growth",
      price: "$100",
      per: "per week · 3 videos",
      blurb: "Every week I make and edit 3 videos for your account, built to help grow your page, gain followers and get your brand seen.",
      points: ["Content ideas and scripts", "3 new videos every week", "Built around what's trending"],
    },
  ],

  // Shown on the Pricing page. Add your handle to show it, e.g. handle: "$clipflow".
  payments: [
    { name: "PayPal", handle: "" },
    { name: "Zelle", handle: "" },
    { name: "Cash App", handle: "" },
  ],

  socials: [
    { label: "YouTube", href: "https://www.youtube.com/@cliparts-w7p" },
  ],
};

export const projects: Project[] = [
  {
    title: "Product Review: Matte Black Wireless Earbuds",
    category: "video",
    description: "Product first look: clean design, matte finish, a case that fits in your palm.",
    year: "2026",
    tags: ["Product", "AI video"],
    youtubeId: "NqAvzO-HI5A",
    href: "https://youtube.com/shorts/NqAvzO-HI5A",
  },
];
