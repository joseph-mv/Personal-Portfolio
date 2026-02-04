import type { Metadata } from "next";

import { ContactForm } from "@/components/contact/ContactForm";
import { ContactLink } from "@/components/contact/ContactLink";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section } from "@/components/layout/Section";
import { siteContent } from "@/content/siteContent";

export const metadata: Metadata = {
  title: "Contact",
  description: siteContent.contact.description,
};

export default function ContactPage() {
  return (
    <Section className="space-y-12">
      <PageHeader title={siteContent.contact.heading} description={siteContent.contact.description} />

      {siteContent.profile.availability && (
        <p className="rounded-lg border border-border bg-secondary/50 px-4 py-2 text-sm font-medium text-foreground">
          {siteContent.profile.availability}
        </p>
      )}

      <section aria-label="Contact form" className="space-y-6">
        <ContactForm />
      </section>

      <section aria-label="Contact links" className="space-y-6">
        <dl className="space-y-5 rounded-xl border border-border bg-card p-6">
          <ContactLink
            label={siteContent.contact.emailLabel}
            href={`mailto:${siteContent.contact.emailAddress}`}
            value={siteContent.contact.emailAddress}
          />
          {siteContent.contact.socialLinks.map((link) => (
            <ContactLink key={link.href} label={link.label} href={link.href} value={link.href} />
          ))}
          {siteContent.profile.resumeUrl ? (
            <ContactLink
              label="Resume"
              href={siteContent.profile.resumeUrl}
              value="Download PDF"
            />
          ) : null}
        </dl>
      </section>
    </Section>
  );
}

