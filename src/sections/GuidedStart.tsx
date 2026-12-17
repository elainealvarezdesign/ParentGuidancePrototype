import { useId } from "react";
import { Link } from "react-router";
import type { Cta, Media } from "@/content/types";
import { Button, CtaButton } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { Container, Section } from "@/components/layout/Section";

/* GuidedStart (docs/system/sections/guided-start.md). Tint band for people who do not know where to begin:
 * a rounded photo, then eyebrow, title, one or two sentences, a primary and a secondary action and an
 * optional one-line note with a link. Photo on top on mobile, on the left from 1024px.
 * A `primary` with only a `label` renders a button with no destination yet (open item, see the page doc). */

export type GuidedStartContent = {
  /** The question people have ("Not sure where to start?"). */
  eyebrow: string;
  /** Up to ~40 characters. */
  title: string;
  /** 1–2 sentences. */
  body: string;
  primary: Cta | { label: string };
  secondary?: Cta;
  /** One short line with one link, e.g. to the FAQ. */
  note?: { text: string; link: { label: string; to: string } };
  image: Media;
};

export function GuidedStart({ content }: { content: GuidedStartContent }) {
  const headingId = useId();
  const { eyebrow, title, body, primary, secondary, note, image } = content;
  return (
    <Section tone="tint" spacing="l" labelledBy={headingId}>
      <Container className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-18">
        <Reveal from="left" className="min-w-0">
          <img src={image.src} alt={image.alt} className="aspect-3/2 w-full rounded-pg-2xl object-cover" />
        </Reveal>
        <Reveal className="flex min-w-0 flex-col gap-4">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 id={headingId} className="text-pg-h1 text-pg-navy">
            {title}
          </h2>
          <p className="text-pg-body-lg text-pg-slate">{body}</p>
          <div className="mt-2 flex flex-wrap gap-3">
            {"to" in primary || "href" in primary ? (
              <CtaButton cta={primary as Cta} />
            ) : (
              <Button type="button">{primary.label}</Button>
            )}
            {secondary && <CtaButton cta={secondary} variant="secondary" />}
          </div>
          {note && (
            <p className="text-sm text-pg-slate">
              {note.text}{" "}
              <Link to={note.link.to} className="font-semibold text-pg-teal-dark underline">
                {note.link.label}
              </Link>
              .
            </p>
          )}
        </Reveal>
      </Container>
    </Section>
  );
}
