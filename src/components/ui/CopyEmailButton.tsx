"use client";

import React, { useState } from "react";
import { Check, Copy } from "lucide-react";

export function CopyEmailButton({
  email,
  className = "",
}: {
  email: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`inline-flex min-h-11 items-center gap-2 rounded-lg border border-[var(--border-default)] bg-[var(--bg-card)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-card-hover)] ${className}`}
      aria-label={`Copy email address ${email}`}
    >
      {copied ? (
        <>
          <Check className="h-4 w-4 text-[var(--accent-success)]" aria-hidden="true" />
          <span>Copied {email}</span>
        </>
      ) : (
        <>
          <Copy className="h-4 w-4 text-[var(--text-secondary)]" aria-hidden="true" />
          <span>Copy email</span>
        </>
      )}
    </button>
  );
}
