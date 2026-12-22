import WorkGrid from "@/components/WorkGrid";
import { projects, site } from "@/content/site";

export default function Home() {
  const year = new Date().getFullYear();

  return (
    <>
      <header className="nav">
        <a href="#top" className="logo">
          {site.name}
          <span className="accent">.</span>
        </a>
        <nav>
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#contact" className="nav-cta">Contact</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero wrap">
          {site.available && (
            <p className="badge">
              <span className="dot" /> Open to work
            </p>
          )}
          <h1>
            <span className="hero-line">{site.name.split(" ")[0]}</span>
            <span className="hero-line">
              {site.name.split(" ").slice(1).join(" ")}
              <span className="accent">.</span>
            </span>
          </h1>
          <p className="role">{site.role}</p>
          <p className="lede">{site.tagline}</p>
          <div className="hero-actions">
            <a href="#work" className="btn">See my work</a>
            <a href={`mailto:${site.email}`} className="btn ghost">Get in touch</a>
          </div>
        </section>

        <section id="work" className="wrap section">
          <div className="section-head">
            <h2>Selected work</h2>
            <span className="count">{String(projects.length).padStart(2, "0")} {projects.length === 1 ? "project" : "projects"}</span>
          </div>
          <WorkGrid projects={projects} />
        </section>

        <section id="about" className="wrap section about">
          <div>
            <h2>About</h2>
            {site.about.map((para) => (
              <p key={para}>{para}</p>
            ))}
          </div>
        </section>

        <section id="contact" className="wrap section contact">
          <h2>
            Got a project<span className="accent">?</span>
          </h2>
          <p className="lede">Clips, reels, edits. Send me the footage and let&apos;s talk.</p>
          <div className="services">
            {site.services.map((svc, i) => (
              <div key={svc.name} className="service">
                <span className="service-num">{String(i + 1).padStart(2, "0")}</span>
                <h3>{svc.name}</h3>
                <p className="price">
                  {svc.price} <span>{svc.per}</span>
                </p>
                <p>{svc.blurb}</p>
                <ul>
                  {svc.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <a href={`mailto:${site.email}`} className="email">{site.email}</a>
          <ul className="socials">
            {site.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noreferrer">{s.label} ↗</a>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="wrap footer">
        <span>© {year} {site.name}</span>
        <a href="#top">Back to top ↑</a>
      </footer>
    </>
  );
}
