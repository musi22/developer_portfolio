import React from "react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { profile } from "@/data/profile";
import { ArrowRight, FileDown, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";

export function HomeContactCta() {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <Card className="p-8 sm:p-10">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-medium uppercase tracking-wider text-[var(--accent-primary)]">
                Contact & Collaboration
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-3xl">
                Let’s build reliable systems together.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
                Available for Backend, Distributed Systems, AI Infrastructure, and Early-stage Startup Engineering roles, as well as open-source collaborations.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[var(--accent-primary)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-primary-ink)] transition-opacity hover:opacity-90"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{profile.email}</span>
              </a>

              <CopyEmailButton email={profile.email} />

              <Link
                href="/contact"
                className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[var(--border-default)] bg-[var(--bg-secondary)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
              >
                <span>Contact Details</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-[var(--border-default)] pt-6 font-mono text-xs text-[var(--text-secondary)]">
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[var(--text-primary)]"
            >
              <GithubIcon className="h-3.5 w-3.5" />
              <span>github.com/musi22</span>
            </a>
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[var(--text-primary)]"
            >
              <LinkedinIcon className="h-3.5 w-3.5" />
              <span>LinkedIn</span>
            </a>
            <a
              href={profile.resumePath}
              download="Rashmi_Shaw_Resume.pdf"
              className="inline-flex items-center gap-1.5 hover:text-[var(--text-primary)]"
            >
              <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download Resume PDF</span>
            </a>
          </div>
        </Card>
      </Container>
    </section>
  );
}
