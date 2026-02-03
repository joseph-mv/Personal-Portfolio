import Link from "next/link";

export type ContactLinkProps = {
  readonly label: string;
  readonly href: string;
  readonly value: string;
};

export function ContactLink({ label, href, value }: ContactLinkProps) {
  const isExternal = href.startsWith("http");

  return (
    <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
      <dt className="text-sm font-medium text-foreground">{label}</dt>
      <dd>
        <Link
          href={href}
          className="text-sm font-medium text-sky-400 underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2"
          target={isExternal ? "_blank" : undefined}
          rel={isExternal ? "noreferrer" : undefined}
        >
          {value}
        </Link>
      </dd>
    </div>
  );
}

