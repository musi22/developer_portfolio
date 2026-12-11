import React from "react";
import { Badge } from "@/components/ui/Badge";
import type { ContributionStatus } from "@/lib/github/types";
import { CheckCircle2, GitPullRequest, GitPullRequestDraft, XCircle, Sparkles } from "lucide-react";

const STATUS_META: Record<
  ContributionStatus,
  {
    label: string;
    variant: "success" | "secondary" | "accent" | "warning" | "danger";
    icon: React.ComponentType<{ className?: string }>;
  }
> = {
  merged: {
    label: "Merged",
    variant: "success",
    icon: CheckCircle2,
  },
  credited_upstream: {
    label: "Credited Upstream (Merged)",
    variant: "secondary",
    icon: Sparkles,
  },
  open: {
    label: "Open",
    variant: "accent",
    icon: GitPullRequest,
  },
  draft: {
    label: "Draft",
    variant: "warning",
    icon: GitPullRequestDraft,
  },
  closed: {
    label: "Closed without merge",
    variant: "danger",
    icon: XCircle,
  },
};

export function StatusBadge({ status }: { status: ContributionStatus }) {
  const meta = STATUS_META[status];
  const Icon = meta.icon;
  return (
    <Badge variant={meta.variant}>
      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{meta.label}</span>
    </Badge>
  );
}
