"use client";

import { useState } from "react";
import type { Category, Project } from "@/content/site";

const FILTERS: { key: "all" | Category; label: string }[] = [
  { key: "all", label: "All" },
  { key: "video", label: "Video" },
  { key: "web", label: "Web" },
  { key: "design", label: "Design" },
];

const LABEL: Record<Category, string> = { video: "Video", web: "Web", design: "Design" };

export default function WorkGrid({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<"all" | Category>("all");
  const shown = filter === "all" ? projects : projects.filter((p) => p.category === filter);
  // Only offer filters for categories that have projects; hide the bar if there's just one.
  const present = new Set(projects.map((p) => p.category));
  const filters = FILTERS.filter((f) => f.key === "all" || present.has(f.key));

  return (
    <>
      {present.size > 1 && (
      <div className="filters" role="tablist" aria-label="Filter work">
        {filters.map((f) => (
          <button
            key={f.key}
            role="tab"
            aria-selected={filter === f.key}
            className={filter === f.key ? "chip active" : "chip"}
            onClick={() => setFilter(f.key)}
          >
            {f.label}
          </button>
        ))}
      </div>
      )}

      <div className="grid">
        {shown.map((p) =>
          p.youtubeId ? (
            <article key={p.title} className="card short">
              <div className="embed">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${p.youtubeId}?rel=0&playsinline=1`}
                  title={p.title}
                  loading="lazy"
                  allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
              <CardBody p={p} />
              {p.href && (
                <a className="watch" href={p.href} target="_blank" rel="noreferrer">
                  Watch on YouTube ↗
                </a>
              )}
            </article>
          ) : (
            <a
              key={p.title}
              href={p.href || undefined}
              target={p.href?.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              className={`card ${p.featured && filter === "all" ? "featured" : ""}`}
            >
              <div
                className={`thumb thumb-${p.category}`}
                style={p.thumbnail ? { backgroundImage: `url(${p.thumbnail.startsWith("/") ? (process.env.NEXT_PUBLIC_BASE_PATH ?? "") + p.thumbnail : p.thumbnail})` } : undefined}
              >
                {!p.thumbnail && <span className="thumb-mark">{LABEL[p.category]}</span>}
                {p.category === "video" && <span className="play" aria-hidden>▶</span>}
              </div>
              <CardBody p={p} />
            </a>
          ),
        )}
      </div>
    </>
  );
}

function CardBody({ p }: { p: Project }) {
  return (
    <div className="card-body">
      <div className="card-meta">
        <span>{LABEL[p.category]}</span>
        <span>{p.year}</span>
      </div>
      <h3>{p.title}</h3>
      <p>{p.description}</p>
      <ul className="tags">
        {p.tags.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
    </div>
  );
}
