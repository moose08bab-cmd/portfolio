import Link from "next/link";
import { site } from "@/content/site";

export default function Nav({ showTab = true }: { showTab?: boolean }) {
  return (
    <>
      <header className="nav">
        <Link href="/" className="logo">
          {site.name}
          <span className="accent">.</span>
        </Link>
        <nav>
          <Link href="/#work">Work</Link>
          <Link href="/#about">About</Link>
          <Link href="/pricing">Pricing</Link>
          <Link href="/#contact" className="nav-cta">Contact</Link>
        </nav>
      </header>
      {showTab && <Link href="/pricing" className="side-tab">Pricing &amp; payment</Link>}
    </>
  );
}
