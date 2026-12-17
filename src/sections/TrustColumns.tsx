import { useId } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Heart, ShieldCheck, Users } from "@/components/ui/icons";
import { Container, Section } from "@/components/layout/Section";

/* TrustColumns (docs/system/sections/trust-columns.md). Why people can trust the site, with icons and text
 * only (no photos): centered heading, then three open columns, each a white icon in a solid teal-dark
 * circle, a title, one sentence and a short uppercase note. Thin dividers between columns from 768px. Exactly three items. */

export const trustColumnIcons = { people: Users, shield: ShieldCheck, heart: Heart };

export type TrustColumnsContent = {
  eyebrow?: string;
  /** Up to ~40 characters. */
  title: string;
  /** 1–2 sentences. */
  intro?: string;
  items: {
    icon: keyof typeof trustColumnIcons;
    /** 2–4 words. */
    title: string;
    /** One sentence, up to ~80 characters. */
    body: string;
    /** 1–3 words. */
    note?: string;
  }[];
};

export function TrustColumns({ content }: { content: TrustColumnsContent }) {
  const headingId = useId();
  const { eyebrow, title, intro, items } = content;
  return (
    <Section spacing="l" labelledBy={headingId}>
      <Container>
        <Reveal>
          <SectionHeading eyebrow={eyebrow} title={title} intro={intro} id={headingId} />
        </Reveal>
        <ul className="mx-auto mt-12 grid max-w-pg-content grid-cols-1 gap-10 md:grid-cols-3 md:gap-0 md:divide-x md:divide-pg-line">
          {items.map(({ icon, title: itemTitle, body, note }, i) => {
            const Icon = trustColumnIcons[icon];
            return (
              <li key={itemTitle} className="md:px-8">
                <Reveal delay={i * 0.08} className="flex flex-col items-center gap-3 text-center">
                  <span className="grid size-18 place-items-center rounded-full bg-pg-teal-dark text-white shadow-pg-card">
                    <Icon size={34} aria-hidden="true" />
                  </span>
                  <h3 className="mt-2 text-pg-h3 text-pg-navy">{itemTitle}</h3>
                  <p className="max-w-xs text-pg-body-lg text-pg-slate">{body}</p>
                  {note && <p className="mt-1 text-pg-eyebrow text-pg-teal-dark">{note}</p>}
                </Reveal>
              </li>
            );
          })}
        </ul>
      </Container>
    </Section>
  );
}
