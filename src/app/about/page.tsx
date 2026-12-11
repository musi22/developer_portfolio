import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { profile } from "@/data/profile";
import { ENGINEERING_CAPABILITY_GROUPS } from "@/data/skills";
import { ArrowUpRight, FileDown, FileText, GraduationCap } from "lucide-react";

export const metadata: Metadata = {
  title: "About",
  description:
    "Professional background, NIT Kurukshetra B.Tech. in Information Technology (2022–2026), engineering focus, and verified resume.",
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  return (
    <section className="py-14 sm:py-20">
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs font-medium uppercase tracking-wider text-[var(--accent-primary)]">
              Background
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              About Rashmi Shaw
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
              {profile.aboutIntro}
            </p>
            <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
              My work centers on systems where software reliability and security matter most: decoupled Kafka/Redpanda pipelines, bounded asynchronous WebSocket gateways, deterministic policy engines for AI agent tool calls, and upstream open-source bug fixes backed by reproducible regression tests.
            </p>

            <div className="mt-8">
              <h2 className="text-lg font-semibold text-[var(--text-primary)]">
                Target Engineering Roles
              </h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {profile.targetRoles.map((role) => (
                  <Badge key={role} variant="neutral">
                    {role}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="mt-8">
              <h2 className="text-lg font-semibold text-[var(--text-primary)]">
                Technical Capability Groups
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {ENGINEERING_CAPABILITY_GROUPS.map((group) => (
                  <Card key={group.id} className="p-4">
                    <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                      {group.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {group.items.map((i) => i.name).join(" · ")}
                    </p>
                  </Card>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-5">
            <Card>
              <div className="flex items-start gap-3">
                <div className="rounded-lg border border-[var(--border-default)] bg-[var(--bg-secondary)] p-2.5 text-[var(--accent-primary)]">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-mono text-xs text-[var(--accent-primary)]">Education</p>
                  <h2 className="mt-1 text-lg font-semibold text-[var(--text-primary)]">
                    {profile.education.institution}
                  </h2>
                  <p className="text-sm text-[var(--text-secondary)]">
                    {profile.education.degree}
                  </p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                <Badge variant="neutral">{profile.education.period}</Badge>
                <Badge variant="success">CGPA: {profile.education.cgpa}</Badge>
              </div>

              <div className="mt-5 border-t border-[var(--border-default)] pt-4">
                <p className="mb-2 font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                  Relevant Coursework
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {profile.education.coursework.map((course) => (
                    <Badge key={course} variant="neutral">
                      {course}
                    </Badge>
                  ))}
                </div>
              </div>
            </Card>

            <Card>
              <div className="flex items-start gap-3">
                <div className="rounded-lg border border-[var(--border-default)] bg-[var(--bg-secondary)] p-2.5 text-[var(--accent-primary)]">
                  <FileText className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-mono text-xs text-[var(--accent-primary)]">Curriculum Vitae</p>
                  <h2 className="mt-1 text-lg font-semibold text-[var(--text-primary)]">
                    Official Resume (PDF)
                  </h2>
                  <p className="mt-1 text-sm text-[var(--text-secondary)]">
                    Latest verified resume aligned with public GitHub contributions and engineering projects.
                  </p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={profile.resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[var(--border-default)] bg-[var(--bg-secondary)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] hover:border-[var(--border-strong)]"
                >
                  <span>View Resume</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={profile.resumePath}
                  download="Rashmi_Shaw_Resume.pdf"
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[var(--accent-primary)] px-4 py-2 text-sm font-semibold text-[var(--accent-primary-ink)] hover:opacity-90"
                >
                  <FileDown className="h-4 w-4" aria-hidden="true" />
                  <span>Download PDF</span>
                </a>
              </div>
            </Card>

            <Card className="p-5">
              <p className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                Explore Proof of Work
              </p>
              <div className="mt-3 flex flex-col gap-2 text-sm">
                <Link href="/open-source" className="text-[var(--accent-primary)] hover:underline">
                  → Verified Open-Source Contributions
                </Link>
                <Link href="/projects" className="text-[var(--accent-primary)] hover:underline">
                  → Engineering Case Studies
                </Link>
                <Link href="/journey" className="text-[var(--accent-primary)] hover:underline">
                  → The Open Source Journey
                </Link>
              </div>
            </Card>
          </div>
        </div>
      </Container>
    </section>
  );
}
