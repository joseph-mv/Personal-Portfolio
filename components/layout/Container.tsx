import type * as React from "react";

import { cn } from "@/lib/utils";

export type ContainerProps = React.ComponentProps<"div">;

export function Container({ className, ...props }: ContainerProps) {
  return (
    <div
      className={cn("mx-auto w-full max-w-5xl px-4 md:px-6", className)}
      {...props}
    />
  );
}

