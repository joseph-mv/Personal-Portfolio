import type { Metadata } from "next";
import Link from "next/link";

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

      <div className="flex flex-col gap-3 sm:flex-row">
        <Button asChild size="lg">
          <Link href="/projects">{siteContent.global.primaryCtaText}</Link>
        </Button>
        <Button asChild variant="outline" size="lg">
          <Link href="/contact">{siteContent.global.secondaryCtaText}</Link>
        </Button>
      </div>

      <section aria-label="Primary tech stack">
        <h2 className="text-sm font-semibold text-foreground">Primary tech stack</h2>
        <ul className="mt-3 flex flex-wrap gap-2">
          {["JavaScript", "Python", "React", "Next.js"].map((item) => (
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
