"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, FileText, ArrowUpRight } from "lucide-react";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { Container } from "@/components/ui/Container";

const NAV_ITEMS = [
  { label: "3D World", href: "/" },
  { label: "Recruiter Mode", href: "/hire" },
  { label: "Projects", href: "/projects" },
  { label: "Open Source", href: "/open-source" },
  { label: "Writing", href: "/writing" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const mobileOpen = openForPath === pathname;

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenForPath(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border-default)] bg-[var(--bg-header)] backdrop-blur-md">
      <Container>
        <div className="flex h-16 items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 rounded-md py-1 text-sm font-semibold tracking-tight text-[var(--text-primary)]"
          >
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-default)] bg-[var(--bg-card)] font-mono text-xs font-bold text-[var(--accent-primary)]">
              RS
            </span>
            <span className="hidden sm:inline">Rashmi Shaw</span>
          </Link>

          <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    active
                      ? "bg-[var(--bg-card)] text-[var(--text-primary)]"
                      : "text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden min-h-10 items-center gap-1.5 rounded-lg border border-[var(--border-default)] bg-[var(--bg-card)] px-3.5 py-2 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-card-hover)] sm:inline-flex"
            >
              <FileText className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
              <span>Resume</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[var(--text-secondary)]" aria-hidden="true" />
            </a>

            <ThemeToggle />

            <button
              type="button"
              onClick={() => setOpenForPath(mobileOpen ? null : pathname)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg border border-[var(--border-default)] bg-[var(--bg-card)] text-[var(--text-primary)] lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </Container>

      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-[var(--border-default)] bg-[var(--bg-primary)] lg:hidden"
        >
          <Container className="py-4">
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setOpenForPath(null)}
                    className={`flex min-h-11 items-center rounded-lg px-3.5 py-2.5 text-base font-medium ${
                      active
                        ? "bg-[var(--bg-card)] text-[var(--text-primary)]"
                        : "text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}

              <div className="mt-3 grid grid-cols-2 gap-2 border-t border-[var(--border-default)] pt-3">
                <a
                  href="/resume.pdf"
                  download="Rashmi_Shaw_Resume.pdf"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-[var(--border-default)] bg-[var(--bg-card)] px-3 py-2.5 text-sm font-medium text-[var(--text-primary)]"
                >
                  <FileText className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
                  <span>Resume PDF</span>
                </a>
                <Link
                  href="/contact"
                  onClick={() => setOpenForPath(null)}
                  className="inline-flex min-h-11 items-center justify-center rounded-lg bg-[var(--accent-primary)] px-3 py-2.5 text-sm font-semibold text-[var(--accent-primary-ink)]"
                >
                  Contact
                </Link>
              </div>
            </nav>
          </Container>
        </div>
      )}
    </header>
  );
}
