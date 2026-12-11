import React from "react";
import { cn } from "@/lib/utils";

export function Card({
  children,
  className,
  interactive = false,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & {
  interactive?: boolean;
}) {
  return (
    <div
      className={cn(
        "rounded-xl border border-[var(--border-default)] bg-[var(--bg-card)] p-6",
        interactive &&
          "transition-colors duration-150 hover:border-[var(--border-strong)] hover:bg-[var(--bg-card-hover)]",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
