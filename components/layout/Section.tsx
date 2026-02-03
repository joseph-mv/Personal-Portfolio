import type * as React from "react";

import { cn } from "@/lib/utils";

export type SectionProps = React.ComponentProps<"section">;

export function Section({ className, ...props }: SectionProps) {
  return <section className={cn("space-y-6", className)} {...props} />;
}

