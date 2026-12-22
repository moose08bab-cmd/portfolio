import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: `Pricing | ${site.name}`,
  description: `Pricing and payment options for ${site.name}.`,
};

const STEPS = [
  { title: "Reach out", text: "Email me with what you need: editing, a growth package, or both." },
  { title: "Agree on the plan", text: "We lock in the number of clips, the style and the deadline." },
  { title: "Pay", text: "Pay with PayPal, Zelle or Cash App. I'll send the details." },
  { title: "Get your clips", text: "Finished videos land in your inbox, ready to post." },
];

export default function Pricing() {
  const year = new Date().getFullYear();

  return (
    <>
      <Nav showTab={false} />
      <main id="top">
        <section className="hero wrap pricing-hero">
          <p className="role">Pricing</p>
          <h1 className="pricing-title">
            Simple prices<span className="accent">.</span>
          </h1>
          <p className="lede">No contracts, no hidden fees. Pick what you need and we&apos;ll get started.</p>
        </section>

        <section className="wrap section">
          <div className="services pricing-cards">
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
                <a href={`mailto:${site.email}?subject=${encodeURIComponent(svc.name)}`} className="btn service-btn">
                  Get started
                </a>
              </div>
            ))}
          </div>
        </section>

        <section className="wrap section">
          <div className="section-head">
            <h2>Payment options</h2>
          </div>
          <div className="pay-grid">
            {site.payments.map((p) => (
              <div key={p.name} className="pay">
                <h3>{p.name}</h3>
                <p>{p.handle || "Details sent when we book"}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="wrap section">
          <div className="section-head">
            <h2>How it works</h2>
          </div>
          <ol className="steps">
            {STEPS.map((s, i) => (
              <li key={s.title}>
                <span className="service-num">{String(i + 1).padStart(2, "0")}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="wrap section contact">
          <h2>
            Ready<span className="accent">?</span>
          </h2>
          <a href={`mailto:${site.email}`} className="email">{site.email}</a>
        </section>
      </main>

      <footer className="wrap footer">
        <span>© {year} {site.name}</span>
        <Link href="/">Back to home</Link>
      </footer>
    </>
  );
}
