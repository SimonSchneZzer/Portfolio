import type { Metadata } from "next";
import { caseStudies } from "@/content/case-studies";
import { site } from "@/content/site";
import { Shell } from "@/components/redesign/shell";
import { Feed } from "@/components/redesign/feed";
import { TLink } from "@/components/redesign/transition";

const title = "All projects | Simon Schnetzer";
const description = "All projects by Simon Schnetzer to scroll through: apps, websites and tools, each with a case study.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/projects" },
  openGraph: { type: "website", url: "/projects", siteName: site.name, title, description }
};

export default function ProjectsPage() {
  return (
    <Shell>
      <TLink href="/#work" back className="rd-back">← Home</TLink>
      <h1 className="rd-sr">All projects</h1>
      <Feed studies={caseStudies} heading="All projects" />
    </Shell>
  );
}
