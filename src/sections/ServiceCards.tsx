import { useId } from "react";
import type { Cta, Media } from "@/content/types";
import UnifiedCard from "@/components/cards/UnifiedCard";
import { CtaButton } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Container, Section } from "@/components/layout/Section";

/* ServiceCards (docs/system/sections/service-cards.md). White band: centered heading, then one
 * UnifiedCard per main area of the site (photo, type badge, title, one sentence, one action) in a
 * 1 → 2 → 4 grid, and an optional secondary "view all" action. */

export type ServiceCardsContent = {
  eyebrow?: string;
  /** Up to ~40 characters. */
  title: string;
  /** One sentence. */
  intro?: string;
  services: {
    /** 1–2 words: the kind of support ("Live sessions"). */
    badge: string;
    /** The area's name. */
    title: string;
    /** One sentence, up to ~70 characters. */
    description: string;
    image: Media;
    cta: Cta;
  }[];
  more?: Cta;
};

export function ServiceCards({ content }: { content: ServiceCardsContent }) {
  const headingId = useId();
  const { eyebrow, title, intro, services, more } = content;
  return (
    <Section id="help" tone="white" spacing="l" labelledBy={headingId}>
      <Container>
        <Reveal>
          <SectionHeading eyebrow={eyebrow} title={title} intro={intro} id={headingId} />
        </Reveal>
        <ul className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <li key={s.title}>
              <Reveal delay={i * 0.08} className="h-full">
                <UnifiedCard image={s.image} badge={s.badge} title={s.title} description={s.description} cta={s.cta} />
              </Reveal>
            </li>
          ))}
        </ul>
        {more && (
          <div className="mt-8 flex justify-center">
            <CtaButton cta={more} variant="secondary" />
          </div>
        )}
      </Container>
    </Section>
  );
}
