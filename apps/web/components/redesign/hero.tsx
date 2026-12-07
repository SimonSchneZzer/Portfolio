export function Hero() {
  return (
    <section id="top" className="rd-hero">
      <div className="rd-hero-copy">
        <p className="rd-pill rd-in"><span className="rd-dot" />Frontend Developer at neke‑neke · Salzburg</p>
        <h1 className="rd-in" style={{ animationDelay: ".08s" }}>
          Clear interfaces<br />for <em>AI products.</em>
        </h1>
        <p className="rd-lead rd-in" style={{ animationDelay: ".16s" }}>
          I build clear interfaces for AI-supported products, with an eye for product, coordination, and delivery.
        </p>
        <div className="rd-actions rd-in" style={{ animationDelay: ".24s" }}>
          <a href="#work" className="rd-btn rd-btn-accent">See the work</a>
          <a href="#ask" className="rd-btn rd-btn-ghost">Ask my AI about me</a>
        </div>
      </div>
      <div className="rd-stage" aria-hidden="true">
        <div className="rd-stack">
          <img src="/images/projects/progressa-dark.jpg" alt="" style={{ ["--z" as string]: "0px", ["--x" as string]: "-10%", ["--y" as string]: "34%", opacity: 0.5 }} />
          <img src="/images/projects/playlist-transfer.jpg" alt="" style={{ ["--z" as string]: "100px", ["--x" as string]: "2%", ["--y" as string]: "20%", opacity: 0.8 }} />
          <img src="/images/projects/vorleser-dark.jpg" alt="" className="is-front" style={{ ["--z" as string]: "200px", ["--x" as string]: "14%", ["--y" as string]: "6%" }} />
        </div>
      </div>
    </section>
  );
}
