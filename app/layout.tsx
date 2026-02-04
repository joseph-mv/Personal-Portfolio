import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Link from "next/link";
import "./globals.css";

import { siteContent } from "@/content/siteContent";
import { Container } from "@/components/layout/Container";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: siteContent.seo.defaultMetaTitle,
    template: `%s | ${siteContent.seo.defaultMetaTitle}`,
  },
  description: siteContent.seo.defaultMetaDescription,
  openGraph: {
    title: siteContent.seo.defaultMetaTitle,
    description: siteContent.seo.defaultMetaDescription,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const year = new Date().getFullYear();

  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased`}>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-background focus:px-3 focus:py-2 focus:text-sm focus:font-medium focus:text-foreground focus:ring-2 focus:ring-sky-400 focus:ring-offset-2"
        >
          Skip to content
        </a>

        <header className="border-b border-border">
          <Container className="flex items-center justify-between py-4">
            <Link
              href="/"
              className="rounded-md text-sm font-semibold tracking-tight text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2"
            >
              Portfolio
            </Link>

            <nav aria-label="Primary">
              <ul className="flex items-center gap-1">
                {siteContent.nav.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="rounded-md px-2 py-1 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </Container>
        </header>

        <main id="main-content" className="py-10 md:py-14">
          <Container>{children}</Container>
        </main>

        <footer className="border-t border-border">
          <Container className="py-8 text-sm text-muted-foreground">
            <p>
              {siteContent.footer.textTemplate
                .replace("{YEAR}", String(year))
                .replace("{NAME}", siteContent.profile.fullName)}
            </p>
            <p className="mt-1">{siteContent.footer.note}</p>
          </Container>
        </footer>
      </body>
    </html>
  );
}
