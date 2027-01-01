import { TLink } from "./transition";
import { portfolioContent } from "@/content/portfolio";

const images: Record<string, string> = {
  vorleser: "/images/projects/vorleser-dark.jpg",
  progressa: "/images/projects/progressa-dark.jpg",
  schnetzerhaus: "/images/projects/schnetzerhaus.jpg",
  hausbuch: "/images/projects/hausbuch.jpg",
  surebet: "/images/projects/surebet-dark.jpg"
};

const tag: Record<string, string> = {
  vorleser: "Own project · Open source",
  progressa: "Team of five · Lead",
  schnetzerhaus: "For my family · In progress",
  hausbuch: "For my family · In use",
  surebet: "Own project"
};

const short: Record<string, string> = {
  progressa: "Real-time Kanban with an AI coach. Project lead and frontend.",
  schnetzerhaus: "New website for a holiday house from around 1790 in Lech.",
  hausbuch: "Booking system for the same house: calendar, invoices, statistics.",
  surebet: "Odds from official APIs, matched and turned into arbitrage."
};

export function Work() {
  const projects = portfolioContent.projects.filter((p) => p.caseStudy && images[p.caseStudy]);
  const client = portfolioContent.projects.find((p) => !p.caseStudy);
  const [lead, ...rest] = projects;

  return (
    <section id="work" className="rd-section">
      <div className="rd-head rd-reveal">
        <h2>Selected work</h2>
        <p>Projects · built and shipped</p>
      </div>
      <div className="rd-grid rd-grid-work">
        <TLink href={`/projects/${lead.caseStudy}`} className="rd-card rd-card-wide rd-reveal">
          <div className="rd-card-img"><img src={images[lead.caseStudy!]} alt={`${lead.title} screenshot`} data-vt={`shot-${lead.caseStudy}`} /></div>
          <div className="rd-card-body">
            <p className="rd-kicker">{tag[lead.caseStudy!]}</p>
            <h3 data-vt={`title-${lead.caseStudy}`}>{lead.title}</h3>
            <p>{lead.summary}</p>
            <span className="rd-more">Case study →</span>
          </div>
        </TLink>
        {rest.map((p, i) => (
          <TLink key={p.title} href={`/projects/${p.caseStudy}`} className="rd-card rd-reveal" style={{ transitionDelay: `${i * 80}ms` }}>
            <div className="rd-card-img"><img src={images[p.caseStudy!]} alt={`${p.title} screenshot`} data-vt={`shot-${p.caseStudy}`} /></div>
            <div className="rd-card-body">
              <p className="rd-kicker">{tag[p.caseStudy!]}</p>
              <h3 data-vt={`title-${p.caseStudy}`}>{p.title}</h3>
              <p>{short[p.caseStudy!] ?? p.summary}</p>
            </div>
          </TLink>
        ))}
        {client ? (
          <div className="rd-card rd-card-wide rd-card-text rd-reveal">
            <div className="rd-card-body">
              <p className="rd-kicker">Client work · since 02/2026</p>
              <h3>{client.title}</h3>
              <p>{client.summary}</p>
            </div>
            <ul className="rd-list">
              {client.highlights?.map((h) => <li key={h}>{h}</li>)}
            </ul>
          </div>
        ) : null}
      </div>
    </section>
  );
}
