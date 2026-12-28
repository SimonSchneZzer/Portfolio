import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ActionIcon, ArrowIcon, ProjectLogo } from "@/components/brand-icons";
import { caseStudies, getCaseStudy } from "@/content/case-studies";
import { site } from "@/content/site";
import { Shell } from "@/components/redesign/shell";
import { TLink } from "@/components/redesign/transition";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const study = getCaseStudy((await params).slug);

  if (!study) {
    return {};
  }

  const path = `/projects/${study.slug}`;

  return {
    title: `${study.seoTitle} | Simon Schnetzer`,
    description: study.description,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      url: path,
      siteName: site.name,
      title: study.seoTitle,
      description: study.description,
      images: [{ url: study.image.src, width: 1440, height: 900, alt: study.image.alt }]
    },
    twitter: { card: "summary_large_image", title: study.seoTitle, description: study.description, images: [study.image.src] }
  };
}

export default async function ProjectPage({ params }: { params: Params }) {
  const study = getCaseStudy((await params).slug);

  if (!study) {
    notFound();
  }

  const url = `${site.url}/projects/${study.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": study.schemaType,
        name: study.title,
        description: study.description,
        url,
        image: `${site.url}${study.image.src}`,
        ...(study.schemaType !== "CreativeWork"
          ? { applicationCategory: "Productivity", operatingSystem: study.slug === "vorleser" ? "macOS, Windows" : "Web" }
          : {}),
        author: { "@type": "Person", "@id": `${site.url}/#person`, name: site.name, url: site.url },
        sameAs: study.links.filter((link) => link.href.startsWith("http")).map((link) => link.href)
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: site.name, item: site.url },
          { "@type": "ListItem", position: 2, name: study.title, item: url }
        ]
      }
    ]
  };
  const otherStudies = caseStudies.filter((other) => other.slug !== study.slug && !other.unlisted);
  const shot = (s: typeof study) => s.image.darkSrc ?? s.image.src;

  return (
    <Shell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article className="rd-project">
        <TLink href="/#work" className="rd-back">← All work</TLink>

        <header className="rd-project-head">
          <div className="rd-project-id">
            <span className="rd-project-logo"><ProjectLogo name={study.logo} /></span>
            <p className="rd-kicker">{study.period}</p>
          </div>
          <h1 style={{ viewTransitionName: `title-${study.slug}` }}>{study.title}</h1>
          <p className="rd-lead">{study.tagline}</p>
          <div className="rd-project-meta">
            <p><span>My role</span>{study.role}</p>
            {study.links.length > 0 ? <div className="rd-project-links">
              {study.links.map((link, i) => {
                const external = link.href.startsWith("http");
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    className={`rd-btn ${i === 0 ? "rd-btn-accent" : "rd-btn-ghost"}`}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                  >
                    <ActionIcon kind={link.icon} />
                    {link.label}
                    {external && link.icon !== "app" ? <ArrowIcon direction="up-right" size={12} /> : null}
                  </a>
                );
              })}
            </div> : null}
          </div>
        </header>

        {/* Mobile first: three phone screens – a row on wide screens, a swipeable strip on phones */}
        <div className="rd-phones" role="list" aria-label={`${study.title} on a phone`}>
          {study.mobile.map((m, i) => (
            <figure key={m.src} className="rd-phone" role="listitem">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={m.src}
                alt={m.alt}
                width={390}
                height={844}
                loading={i === 0 ? "eager" : "lazy"}
                style={i === 0 ? { viewTransitionName: `shot-${study.slug}` } : undefined}
              />
            </figure>
          ))}
        </div>

        <div className="rd-project-intro rd-reveal">
          {study.intro.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>

        <figure className="rd-project-shot rd-reveal">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={shot(study)} alt={study.image.alt} width={1440} height={900} loading="lazy" />
          <figcaption>On a larger screen</figcaption>
        </figure>

        {study.before ? (
          <figure className="rd-project-shot rd-project-before rd-reveal">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={study.before.src} alt={study.before.alt} width={study.before.width} height={study.before.height} loading="lazy" />
            <figcaption>{study.before.caption}</figcaption>
          </figure>
        ) : null}

        {study.sections.map((section) => (
          <section key={section.heading} className="rd-project-section rd-reveal">
            <h2>{section.heading}</h2>
            <ul>{section.items.map((item) => <li key={item}>{item}</li>)}</ul>
          </section>
        ))}

        <section className="rd-project-section rd-reveal">
          <h2>Tech</h2>
          <ul className="rd-chips">{study.stack.map((tech) => <li key={tech}>{tech}</li>)}</ul>
        </section>
      </article>

      <section className="rd-ask rd-reveal">
        <div>
          <h2>Questions about {study.title}?</h2>
          <p>Ask my AI – it knows my projects in detail.</p>
        </div>
        <TLink href="/#ask" className="rd-btn rd-btn-accent">Ask my AI →</TLink>
      </section>

      <nav className="rd-section rd-more" aria-label="More projects">
        <div className="rd-head rd-reveal"><h2>More projects</h2></div>
        <div className="rd-grid">
          {otherStudies.map((other, i) => (
            <TLink key={other.slug} href={`/projects/${other.slug}`} className="rd-card rd-reveal" style={{ transitionDelay: `${i * 60}ms` }}>
              <div className="rd-card-img">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={shot(other)} alt="" data-vt={`shot-${other.slug}`} />
              </div>
              <div className="rd-card-body">
                <h3 data-vt={`title-${other.slug}`}>{other.title}</h3>
                <p>{other.tagline}</p>
              </div>
            </TLink>
          ))}
        </div>
      </nav>
    </Shell>
  );
}
