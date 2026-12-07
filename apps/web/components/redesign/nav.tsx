import { LogoMark } from "./logo";

export function Nav() {
  return (
    <header className="rd-nav">
      <a href="#top" className="rd-brand" aria-label="Simon Schnetzer – back to top">
        <LogoMark />
        <span>Simon Schnetzer</span>
      </a>
      <nav aria-label="Main" className="rd-links">
        <a href="#work">Work</a>
        <a href="#about">About</a>
        <a href="#ask">Ask my AI</a>
        <a href="/simon-schnetzer-cv.pdf" target="_blank" rel="noopener">CV</a>
        <a href="mailto:simon@schnetzer.at" className="rd-btn rd-btn-light">Email me</a>
      </nav>
    </header>
  );
}
