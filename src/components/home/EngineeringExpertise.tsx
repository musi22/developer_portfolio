import React from "react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card } from "@/components/ui/Card";
import { ENGINEERING_CAPABILITY_GROUPS } from "@/data/skills";

export function EngineeringExpertise() {
  return (
    <section className="border-b border-[var(--border-default)] py-16 sm:py-20">
      <Container>
        <SectionHeader
          eyebrow="Capabilities"
          title="Engineering Expertise"
          description="Capabilities grounded directly in shipped repositories and upstream open-source pull requests — linked to their underlying implementations."
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {ENGINEERING_CAPABILITY_GROUPS.map((group) => (
            <Card key={group.id} className="flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-semibold text-[var(--text-primary)]">
                  {group.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {group.description}
                </p>

                <ul className="mt-4 space-y-2">
                  {group.items.map((item) => (
                    <li
                      key={item.name}
                      className="flex items-center justify-between gap-2 border-b border-[var(--border-default)]/60 pb-2 text-sm last:border-b-0 last:pb-0"
                    >
                      <span className="font-medium text-[var(--text-primary)]">
                        {item.name}
                      </span>
                      <Link
                        href={item.proofHref}
                        className="font-mono text-xs text-[var(--accent-primary)] hover:underline"
                      >
                        {item.proofLabel}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
