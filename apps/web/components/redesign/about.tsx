import { portfolioContent } from "@/content/portfolio";

const stack = ["React", "Next.js", "TypeScript", "Tailwind CSS", "Python", "Figma"];

export function About() {
  return (
    <section id="about" className="rd-section rd-about">
      <div className="rd-about-side rd-reveal">
        <div className="rd-portrait"><img src="/images/simon-portrait.jpg" alt="Portrait of Simon Schnetzer" /></div>
        <ul className="rd-chips" aria-label="Tools I use">
          {stack.map((s) => <li key={s}>{s}</li>)}
        </ul>
      </div>
      <div className="rd-about-main">
        <p className="rd-kicker rd-reveal">About</p>
        <h2 className="rd-reveal">Frontend Developer at neke‑neke, producing master&rsquo;s student in Salzburg.</h2>
        <p className="rd-lead rd-reveal">{portfolioContent.headline}</p>
        <div className="rd-focus">
          {portfolioContent.focusAreas.map((f, i) => (
            <div key={f.title} className="rd-focus-item rd-reveal" style={{ transitionDelay: `${i * 80}ms` }}>
              <h3>{f.title}</h3>
              <p>{f.description}</p>
            </div>
          ))}
        </div>
        <a href="/simon-schnetzer-cv.pdf" target="_blank" rel="noopener" className="rd-btn rd-btn-ghost rd-reveal">View CV →</a>
      </div>
    </section>
  );
}
