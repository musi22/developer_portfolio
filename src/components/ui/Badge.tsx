import React from "react";
import { cn } from "@/lib/utils";

type BadgeVariant = "neutral" | "accent" | "success" | "secondary" | "warning" | "danger";

const variantStyles: Record<BadgeVariant, string> = {
  neutral:
    "border-[var(--border-default)] bg-[var(--bg-secondary)] text-[var(--text-secondary)]",
  accent:
    "border-[var(--accent-primary)]/30 bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]",
  success:
    "border-[var(--accent-success)]/30 bg-[var(--accent-success-soft)] text-[var(--accent-success)]",
  secondary:
    "border-[var(--accent-secondary)]/30 bg-[var(--accent-secondary-soft)] text-[var(--accent-secondary)]",
  warning:
    "border-[var(--accent-warning)]/30 bg-[var(--accent-warning-soft)] text-[var(--accent-warning)]",
  danger:
    "border-[var(--accent-danger)]/30 bg-[var(--accent-danger-soft)] text-[var(--accent-danger)]",
};

export function Badge({
  children,
  variant = "neutral",
  className,
}: {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md border px-2.5 py-0.5 font-mono text-xs font-medium",
        variantStyles[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
