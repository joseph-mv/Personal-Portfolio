import type { Metadata } from "next";
import Link from "next/link";
import { Download, Github, Linkedin, Mail } from "lucide-react";

import { Section } from "@/components/layout/Section";
import { siteContent } from "@/content/siteContent";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Home",
  description: siteContent.global.siteDescription,
};

export default function HomePage() {
  return (
    <Section className="space-y-12">
      <div className="space-y-6">
        <div className="space-y-4">
          <h1 className="text-3xl font-semibold leading-tight tracking-tight text-foreground md:text-4xl">
            {siteContent.home.heroHeadline}
          </h1>
          <p className="max-w-2xl text-lg leading-8 text-muted-foreground">
            {siteContent.home.heroSubheadline}
          </p>
        </div>

        <p className="max-w-2xl text-base leading-7 text-muted-foreground">
          {siteContent.home.introParts.map((part, index) =>
            part.emphasis ? <strong key={index}>{part.text}</strong> : part.text
          )}
        </p>
      </div>

      <div className="space-y-6">
        <div className="flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${siteContent.profile.email}`}
            className="inline-flex size-11 items-center justify-center rounded-full bg-background text-foreground shadow-sm transition hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2"
            aria-label="Email"
          >
            <Mail className="size-4" />
          </a>
          <Link
            href={siteContent.profile.linkedin}
            className="inline-flex size-11 items-center justify-center rounded-full bg-background text-foreground shadow-sm transition hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2"
            aria-label="LinkedIn"
            target="_blank"
            rel="noreferrer"
          >
            <Linkedin className="size-4" />
          </Link>
          <Link
            href={siteContent.profile.github}
            className="inline-flex size-11 items-center justify-center rounded-full bg-background text-foreground shadow-sm transition hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2"
            aria-label="GitHub"
            target="_blank"
            rel="noreferrer"
          >
            <Github className="size-4" />
          </Link>
        </div>

        {siteContent.profile.resumeUrl && (
          <Button asChild size="lg">
            <a
              href={siteContent.profile.resumeUrl}
              target="_blank"
              rel="noreferrer"
            >
              <Download />
              See My Resume
            </a>
          </Button>
        )}
      </div>

      <section aria-label="Experience Roadmap" className="space-y-6">
        <h2 className="text-xl font-semibold text-foreground">Experience</h2>
        <div className="relative space-y-8 pl-8">
          <div className="absolute left-0 top-2 bottom-0 w-0.5 bg-border" />
          {siteContent.home.experienceRoadmap.map((exp, index) => (
            <div key={index} className="relative">
              <div className="absolute -left-8 top-1 size-3 rounded-full border-2 border-foreground bg-background" />
              <div className="space-y-1">
                <h3 className="text-base font-semibold text-foreground">{exp.company}</h3>
                <p className="text-sm text-foreground">{exp.position}</p>
                <p className="text-sm text-muted-foreground">{exp.timeline}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section aria-label="Skills & Technologies" className="space-y-6">
        <h2 className="text-xl font-semibold text-foreground">Skills & Technologies</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {siteContent.home.skillsCategories.map((category) => (
            <div key={category.category} className="space-y-3">
              <h3 className="text-sm font-semibold text-foreground">{category.category}</h3>
              <ul className="space-y-2">
                {category.skills.map((skill) => (
                  <li key={skill} className="text-sm text-muted-foreground">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section aria-label="Featured Projects" className="space-y-6">
        <h2 className="text-xl font-semibold text-foreground">Projects</h2>
        <div className="space-y-6">
          {siteContent.home.featuredProjects.map((project) => (
            <div key={project.name} className="space-y-2">
              <h3 className="text-base font-semibold text-foreground">{project.name}</h3>
              <ul className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <li
                    key={tech}
                    className="text-sm text-muted-foreground"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </Section>
  );
}
