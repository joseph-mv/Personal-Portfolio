import type { Metadata } from "next";

import { PageHeader } from "@/components/layout/PageHeader";
import { Section } from "@/components/layout/Section";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { siteContent } from "@/content/siteContent";

export const metadata: Metadata = {
  title: "About",
  description: siteContent.about.description[0],
};

export default function AboutPage() {
  return (
    <Section className="space-y-12">
      <PageHeader title={siteContent.about.heading} description={siteContent.about.description[0]} />

      {siteContent.profile.location && (
        <p className="text-sm text-muted-foreground">Based in {siteContent.profile.location}</p>
      )}

      <section aria-label="About details" className="space-y-4">
        {siteContent.about.description.slice(1).map((paragraph) => (
          <p key={paragraph} className="max-w-3xl text-base leading-7 text-muted-foreground">
            {paragraph}
          </p>
        ))}
      </section>

      <section aria-labelledby="skills-heading" className="space-y-4">
        <h2 id="skills-heading" className="text-xl font-semibold text-foreground">
          {siteContent.about.skillsHeading}
        </h2>
        <ul className="grid gap-2 sm:grid-cols-2">
          {siteContent.about.skills.map((skill) => (
            <li key={skill} className="text-sm text-muted-foreground">
              {skill}
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="experience-heading" className="space-y-4">
        <h2 id="experience-heading" className="text-xl font-semibold text-foreground">
          Experience
        </h2>
        <div className="grid gap-4">
          {siteContent.about.experience.map((role) => (
            <Card key={role.title}>
              <CardHeader className="space-y-1">
                <CardTitle className="text-base">{role.title}</CardTitle>
                {role.duration ? (
                  <p className="text-sm text-muted-foreground">{role.duration}</p>
                ) : null}
                {role.product ? (
                  <p className="text-sm text-muted-foreground">{role.product}</p>
                ) : null}
              </CardHeader>
              <CardContent>
                <ul className="list-disc space-y-2 pl-5 text-sm text-muted-foreground">
                  {role.responsibilities.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </Section>
  );
}

