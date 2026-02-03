import type { Metadata } from "next";

import { PageHeader } from "@/components/layout/PageHeader";
import { Section } from "@/components/layout/Section";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { siteContent } from "@/content/siteContent";

export const metadata: Metadata = {
  title: "Projects",
  description: siteContent.projects.intro,
};

export default function ProjectsPage() {
  return (
    <Section className="space-y-12">
      <PageHeader title={siteContent.projects.heading} description={siteContent.projects.intro} />

      <section aria-label="Projects list" className="grid gap-6 md:grid-cols-2">
        {siteContent.projects.items.map((project) => (
          <ProjectCard key={project.name} project={project} />
        ))}
      </section>
    </Section>
  );
}

