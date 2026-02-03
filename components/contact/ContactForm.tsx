"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { siteContent } from "@/content/siteContent";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type FormErrors = {
  name?: string;
  email?: string;
  message?: string;
};

export function ContactForm() {
  const [errors, setErrors] = useState<FormErrors>({});

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const form = e.currentTarget;
    const formData = new FormData(form);
    const name = (formData.get("name") as string).trim();
    const email = (formData.get("email") as string).trim();
    const message = (formData.get("message") as string).trim();

    const newErrors: FormErrors = {};

    if (!name) {
      newErrors.name = siteContent.contact.formErrors.required;
    }

    if (!email) {
      newErrors.email = siteContent.contact.formErrors.required;
    } else if (!EMAIL_REGEX.test(email)) {
      newErrors.email = siteContent.contact.formErrors.invalidEmail;
    }

    if (!message) {
      newErrors.message = siteContent.contact.formErrors.required;
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    const subject = encodeURIComponent(`Message from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );
    const mailtoUrl = `mailto:${siteContent.contact.emailAddress}?subject=${subject}&body=${body}`;

    window.location.href = mailtoUrl;
  }

  return (
    <form
      onSubmit={handleSubmit}
      aria-label="Contact form"
      className="space-y-6 rounded-xl border border-border bg-card p-6"
    >
      <fieldset className="space-y-6">
        <div className="space-y-2">
          <label htmlFor="contact-name" className="text-sm font-medium text-foreground">
            {siteContent.contact.formLabels.name}
          </label>
          <Input
            id="contact-name"
            name="name"
            type="text"
            required
            aria-required="true"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            className="w-full"
          />
          {errors.name && (
            <p id="contact-name-error" className="text-sm text-destructive">
              {errors.name}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <label htmlFor="contact-email" className="text-sm font-medium text-foreground">
            {siteContent.contact.formLabels.email}
          </label>
          <Input
            id="contact-email"
            name="email"
            type="email"
            required
            aria-required="true"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            className="w-full"
          />
          {errors.email && (
            <p id="contact-email-error" className="text-sm text-destructive">
              {errors.email}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <label htmlFor="contact-message" className="text-sm font-medium text-foreground">
            {siteContent.contact.formLabels.message}
          </label>
          <Textarea
            id="contact-message"
            name="message"
            required
            aria-required="true"
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? "contact-message-error" : undefined}
            className="min-h-24 w-full"
            rows={5}
          />
          {errors.message && (
            <p id="contact-message-error" className="text-sm text-destructive">
              {errors.message}
            </p>
          )}
        </div>

        <Button type="submit" size="default">
          {siteContent.contact.formSubmitText}
        </Button>
      </fieldset>
    </form>
  );
}
