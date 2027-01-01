import { ProjectLogo } from "@/components/brand-icons";
import { caseStudies, type CaseStudy } from "@/content/case-studies";
import { TLink } from "./transition";
import { FeedKeys } from "./feed-keys";

/** Projects to scroll through, one per screen, with a clear end. Used on /projects and at the bottom of every project page. */
export function Feed({ studies, heading }: { studies: CaseStudy[]; heading: string }) {
  return (
    <section className="rd-feed" aria-label={heading}>
      <FeedKeys />
      {studies.map((study, i) => (
        <article key={study.slug} className="rd-feed-item" data-feed>
          <TLink href={`/projects/${study.slug}`} className="rd-feed-card">
            <div className="rd-feed-media" aria-hidden="true">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="rd-feed-wide" src={study.image.darkSrc ?? study.image.src} alt="" width={1440} height={900} loading={i ? "lazy" : "eager"} />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="rd-feed-phone" src={study.mobile[0].src} alt="" width={390} height={844} loading={i ? "lazy" : "eager"} data-vt={`shot-${study.slug}`} />
            </div>
            <div className="rd-feed-body">
              <p className="rd-feed-top">
                <span className="rd-project-logo"><ProjectLogo name={study.logo} /></span>
                <span className="rd-feed-count">{i + 1} / {studies.length}</span>
              </p>
              <h2 data-vt={`title-${study.slug}`}>{study.title}</h2>
              <p>{study.tagline}</p>
              <span className="rd-btn rd-btn-accent">Case study →</span>
            </div>
          </TLink>
        </article>
      ))}
      <div className="rd-feed-item rd-feed-end" data-feed>
        <h2>That’s all of them.</h2>
        <p>Something you liked, or something you need? Write to me.</p>
        <div>
          <a className="rd-btn rd-btn-accent" href="mailto:simon@schnetzer.at">Email me</a>
          <TLink href="/#ask" className="rd-btn rd-btn-ghost">Ask my AI</TLink>
        </div>
      </div>
    </section>
  );
}
