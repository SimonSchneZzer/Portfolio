import { portfolioContent } from "@/content/portfolio";
import { TLink } from "./transition";
import { FeedbackLink } from "./feedback";

export function Footer() {
  return (
    <footer className="rd-footer">
      <span>© {new Date().getFullYear()} Simon Schnetzer · Salzburg</span>
      <span className="rd-footer-links">
        {portfolioContent.links.map((l) => <a key={l.href} href={l.href} target="_blank" rel="noopener">{l.label}</a>)}
        <FeedbackLink>Report a problem</FeedbackLink>
        <FeedbackLink kind="idea">Suggest an idea</FeedbackLink>
        <TLink href="/legal">Legal</TLink>
      </span>
    </footer>
  );
}
