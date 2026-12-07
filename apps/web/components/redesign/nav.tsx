import { LogoMark } from "./logo";
import { TLink } from "./transition";

export function Nav() {
  return (
    <header className="rd-nav">
      <TLink href="/#top" className="rd-brand" aria-label="Simon Schnetzer – home">
        <LogoMark />
        <span>Simon Schnetzer</span>
      </TLink>
      <nav aria-label="Main" className="rd-links">
        <TLink href="/#work">Work</TLink>
        <TLink href="/#about">About</TLink>
        <TLink href="/#ask">Ask my AI</TLink>
        <a href="/simon-schnetzer-cv.pdf" target="_blank" rel="noopener">CV</a>
        <a href="mailto:simon@schnetzer.at" className="rd-btn rd-btn-light">Email me</a>
      </nav>
    </header>
  );
}
