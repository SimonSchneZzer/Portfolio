import Link from "next/link";
import { portfolioContent } from "@/content/portfolio";

export function Footer() {
  return (
    <footer className="rd-footer">
      <span>© {new Date().getFullYear()} Simon Schnetzer · Salzburg</span>
      <span className="rd-footer-links">
        {portfolioContent.links.map((l) => <a key={l.href} href={l.href} target="_blank" rel="noopener">{l.label}</a>)}
        <Link href="/legal">Legal</Link>
      </span>
    </footer>
  );
}
