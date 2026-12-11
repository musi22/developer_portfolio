import React from "react";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { profile } from "@/data/profile";
import { GraduationCap } from "lucide-react";

export function EducationSection() {
  return (
    <section className="border-b border-[var(--border-default)] bg-[var(--bg-secondary)] py-16 sm:py-20">
      <Container>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-medium uppercase tracking-wider text-[var(--accent-primary)]">
              Education & Foundation
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-3xl">
              Academic Background
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
              {profile.aboutIntro}
            </p>
          </div>

          <div className="lg:col-span-7">
            <Card>
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 rounded-lg border border-[var(--border-default)] bg-[var(--bg-secondary)] p-2.5 text-[var(--accent-primary)]">
                    <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-[var(--text-primary)]">
                      {profile.education.institution}
                    </h3>
                    <p className="text-sm text-[var(--text-secondary)]">
                      {profile.education.degree}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="neutral">{profile.education.period}</Badge>
                  <Badge variant="success">CGPA: {profile.education.cgpa}</Badge>
                </div>
              </div>

              <div className="mt-5 border-t border-[var(--border-default)] pt-4">
                <p className="mb-2.5 font-mono text-xs font-medium uppercase tracking-wider text-[var(--text-muted)]">
                  Core Engineering Coursework
                </p>
                <div className="flex flex-wrap gap-2">
                  {profile.education.coursework.map((course) => (
                    <Badge key={course} variant="neutral">
                      {course}
                    </Badge>
                  ))}
                </div>
              </div>
            </Card>
          </div>
        </div>
      </Container>
    </section>
  );
}
