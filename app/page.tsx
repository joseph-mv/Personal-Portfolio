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

      <section aria-label="Primary tech stack">
        <h2 className="text-sm font-semibold text-foreground">Primary tech stack</h2>
        <ul className="mt-3 flex flex-wrap gap-2">
          {siteContent.profile.primaryTechStack.map((item) => (
            <li
              key={item}
              className="rounded-full border border-border bg-secondary px-3 py-1 text-xs font-medium text-foreground"
            >
              {item}
            </li>
          ))}
        </ul>
      </section>
    </Section>
  );
}
