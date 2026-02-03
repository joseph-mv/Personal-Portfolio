import Image from "next/image";
import Link from "next/link";

import type { Project } from "@/content/siteContent";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

export type ProjectCardProps = {
  readonly project: Project;
  readonly screenshot?: {
    readonly src: string;
    readonly alt: string;
  };
};

export function ProjectCard({ project, screenshot }: ProjectCardProps) {
  return (
    <Card className="overflow-hidden">
      <CardHeader className="space-y-2">
        <CardTitle className="text-lg font-semibold text-foreground">
          {project.name}
        </CardTitle>
        <p className="text-sm leading-6 text-muted-foreground">{project.description}</p>
      </CardHeader>

      <CardContent className="space-y-4">
        {screenshot ? (
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg border border-border bg-secondary">
            <Image
              src={screenshot.src}
              alt={screenshot.alt}
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 640px, 100vw"
            />
          </div>
        ) : null}

        <ul className="flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-border bg-secondary px-3 py-1 text-xs font-medium text-foreground"
            >
              {tech}
            </li>
          ))}
        </ul>
      </CardContent>

      {project.links.length ? (
        <CardFooter className="gap-4">
          {project.links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-sky-400 underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2"
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel={link.href.startsWith("http") ? "noreferrer" : undefined}
            >
              {link.label}
            </Link>
          ))}
        </CardFooter>
      ) : null}
    </Card>
  );
}

