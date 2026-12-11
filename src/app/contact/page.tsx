import React from "react";
import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { ContactForm } from "@/components/contact/ContactForm";
import { profile } from "@/data/profile";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";
import { FileDown, Mail, ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Rashmi Shaw for backend engineering, distributed systems, AI infrastructure roles, startup collaborations, and open-source work.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  const emailFormEnabled = Boolean(process.env.RESEND_API_KEY);

  return (
    <section className="py-14 sm:py-20">
      <Container>
        <div className="mb-10 max-w-3xl">
          <p className="font-mono text-xs font-medium uppercase tracking-wider text-[var(--accent-primary)]">
            Get in Touch
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            Contact &amp; Availability
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
            Available for full-time engineering roles, early-stage startup collaborations, and open-source engineering work across backend systems and AI infrastructure.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-5">
            <Card>
              <Badge variant="success">Open to Opportunities</Badge>
              <h2 className="mt-3 text-lg font-semibold text-[var(--text-primary)]">
                Direct Channels
              </h2>

              <div className="mt-4 space-y-3 text-sm">
                <div className="rounded-lg border border-[var(--border-default)] bg-[var(--bg-secondary)] p-3.5">
                  <p className="font-mono text-xs text-[var(--text-muted)]">Email</p>
                  <a
                    href={`mailto:${profile.email}`}
                    className="mt-1 inline-flex items-center gap-2 font-medium text-[var(--accent-primary)] hover:underline"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>{profile.email}</span>
                  </a>
                  <div className="mt-3">
                    <CopyEmailButton email={profile.email} />
                  </div>
                </div>

                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-lg border border-[var(--border-default)] bg-[var(--bg-secondary)] p-3.5 transition-colors hover:border-[var(--border-strong)]"
                >
                  <div className="flex items-center gap-2.5">
                    <GithubIcon className="h-4 w-4 text-[var(--text-primary)]" />
                    <span className="font-medium text-[var(--text-primary)]">GitHub (@musi22)</span>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[var(--text-secondary)]" aria-hidden="true" />
                </a>

                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-lg border border-[var(--border-default)] bg-[var(--bg-secondary)] p-3.5 transition-colors hover:border-[var(--border-strong)]"
                >
                  <div className="flex items-center gap-2.5">
                    <LinkedinIcon className="h-4 w-4 text-[var(--text-primary)]" />
                    <span className="font-medium text-[var(--text-primary)]">LinkedIn</span>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[var(--text-secondary)]" aria-hidden="true" />
                </a>

                <a
                  href={profile.resumePath}
                  download="Rashmi_Shaw_Resume.pdf"
                  className="flex items-center justify-between rounded-lg border border-[var(--border-default)] bg-[var(--bg-secondary)] p-3.5 transition-colors hover:border-[var(--border-strong)]"
                >
                  <div className="flex items-center gap-2.5">
                    <FileDown className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
                    <span className="font-medium text-[var(--text-primary)]">Download Resume (PDF)</span>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[var(--text-secondary)]" aria-hidden="true" />
                </a>
              </div>
            </Card>
          </div>

          <div className="lg:col-span-7">
            <ContactForm enabled={emailFormEnabled} />
          </div>
        </div>
      </Container>
    </section>
  );
}
