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
  name: "Your Name",
  role: "Video editor · Developer · Designer",
  tagline: "I make clips that stop the scroll, sites that load fast, and visuals people remember.",
  location: "Your City",
  email: "you@example.com",
  available: true, // shows the "Open to work" badge

  about: [
    "Short intro: who you are and what you love making. Two or three sentences is plenty.",
    "A second paragraph for how you work, who you've worked with, or what you're looking for next.",
  ],

  skills: {
    Video: ["Premiere Pro", "After Effects", "CapCut", "DaVinci Resolve"],
    Web: ["React", "Next.js", "TypeScript", "CSS"],
    Design: ["Figma", "Photoshop", "Illustrator", "Branding"],
  } as Record<string, string[]>,

  socials: [
    { label: "YouTube", href: "https://youtube.com/" },
    { label: "TikTok", href: "https://tiktok.com/" },
    { label: "Instagram", href: "https://instagram.com/" },
    { label: "GitHub", href: "https://github.com/" },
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
    title: "Portfolio Site",
    category: "web",
    description: "This site: built with Next.js and React, fully responsive, dark by design.",
    year: "2026",
    tags: ["Next.js", "React", "TypeScript"],
    href: "#",
  },
  {
    title: "Brand Identity Concept",
    category: "design",
    description: "Logo, color system and social templates for a fictional streetwear label.",
    year: "2026",
    tags: ["Branding", "Figma"],
    href: "#",
  },
  {
    title: "Short-form Clip Series",
    category: "video",
    description: "A run of 30-second clips with captions and hooks built for retention.",
    year: "2025",
    tags: ["Shorts", "Captions", "Hooks"],
    href: "#",
  },
  {
    title: "Landing Page Build",
    category: "web",
    description: "A conversion-focused landing page with animations and a contact form.",
    year: "2025",
    tags: ["HTML/CSS", "JavaScript"],
    href: "#",
  },
  {
    title: "Thumbnail Pack",
    category: "design",
    description: "Bold, high-contrast thumbnails designed to lift click-through rate.",
    year: "2025",
    tags: ["Photoshop", "Thumbnails"],
    href: "#",
  },
];
