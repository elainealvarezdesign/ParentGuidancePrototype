import { useState } from "react";
import { Link } from "react-router";
import { motion } from "motion/react";
import type { Media, Title } from "@/content/types";
import { Button } from "@/components/ui/Button";
import { SearchField } from "@/components/ui/SearchField";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { Container, Section } from "@/components/layout/Section";
import { DURATION } from "@/lib/motion";

/* HomeHero (docs/system/sections/home-hero.md). Split hero, only on the home page: eyebrow, display title
 * with one word in the script font over a brush underline, one intro sentence, the hero search and a row
 * of popular topics. The photo fills the right half from 1024px, cut by a dry-brush S stroke; below 1024px
 * it runs edge to edge under the text and fades up into the cream background (no stroke). */

export type HomeHeroContent = {
  /** 2–5 words, all caps on screen. */
  eyebrow?: string;
  /** 3–6 words. `highlight` is one word, rendered in the script font with a brush underline. */
  title: Title;
  /** One sentence, up to ~110 characters. */
  intro: string;
  search: { label: string; placeholder: string; buttonLabel: string };
  /** 3–5 one- or two-word topics; each links to the search page. */
  popular?: { label: string; topics: string[] };
  /** Portrait or square photo with the faces in the upper half; shown mirrored, so keep people away from
   * the original's right edge (it becomes the left edge, under the brush). */
  image: Media;
};

const CLIP_ID = "home-hero-brush";

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: DURATION.reveal, delay },
});

/** Rough brush line under the script word. Decorative. */
function BrushUnderline() {
  return (
    <svg
      className="absolute top-1/2 -left-[7%] -z-10 h-[0.32em] w-[112%] overflow-visible opacity-75"
      viewBox="0 0 300 40"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <filter id="home-hero-ul-rough" x="-2%" y="-40%" width="104%" height="180%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9 0.08" numOctaves="2" seed="3" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="5" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
      <g filter="url(#home-hero-ul-rough)">
        <path
          d="M3,31 C70,25 160,17 297,11 C299,13 298,17 295,18 C170,22 80,31 9,37 C3,37 1,33 3,31 Z"
          className="fill-pg-sage"
          opacity=".7"
        />
        <path d="M14,34 C100,27 200,21 292,16" className="stroke-pg-line" strokeWidth="1.4" fill="none" />
      </g>
    </svg>
  );
}

/** The S-shaped dry-brush stroke along the photo edge (desktop). Coordinates are in a 1000×1000 box
 * stretched over the photo; the photo clip path below follows its inner edge. Decorative. */
function BrushStroke() {
  const streak = "fill-none [vector-effect:non-scaling-stroke]";
  return (
    <svg
      className="pointer-events-none absolute inset-0 hidden h-full w-full overflow-visible lg:block"
      viewBox="0 0 1000 1000"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <clipPath id={CLIP_ID} clipPathUnits="objectBoundingBox">
          <path d="M0.085,0 C0.19,0.082 0.262,0.20 0.274,0.345 C0.286,0.478 0.286,0.592 0.368,0.668 C0.47,0.758 0.70,0.792 1,0.796 L1,0 Z" />
        </clipPath>
        <filter id="home-hero-dry" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.6 0.04" numOctaves="2" seed="11" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="4" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <filter id="home-hero-dry-out" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9 0.06" numOctaves="3" seed="4" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="7" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <linearGradient id="home-hero-band" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" style={{ stopColor: "var(--pg-sage)" }} />
          <stop offset="1" style={{ stopColor: "var(--pg-teal)", stopOpacity: 0.55 }} />
        </linearGradient>
      </defs>
      {/* dry outer edge */}
      <path
        filter="url(#home-hero-dry-out)"
        d="M16,0 C78,92 158,196 172,334 C186,472 188,606 280,730 C392,866 650,940 1000,946 L1000,926 C650,920 404,848 296,720 C206,600 202,470 190,332 C176,196 98,90 38,0 Z"
        className="fill-pg-sage"
        opacity=".5"
      />
      {/* main stroke: thin at the top, wide where it bends under the photo */}
      <path
        filter="url(#home-hero-dry)"
        d="M30,0 C90,90 170,190 185,330 C200,470 200,600 290,720 C400,850 650,920 1000,925 L1000,780 C700,775 480,740 380,650 C300,580 300,470 290,350 C280,200 210,80 100,0 Z"
        fill="url(#home-hero-band)"
      />
      {/* bristle streaks */}
      <g strokeLinecap="round" filter="url(#home-hero-dry)">
        <path
          d="M58,0 C122,92 196,200 214,336 C228,476 230,604 316,708 C420,830 660,888 1000,890"
          className={`${streak} stroke-white`}
          strokeWidth="3"
          opacity=".45"
        />
        <path
          d="M80,0 C148,88 226,196 246,340 C258,470 260,590 340,682 C440,790 670,840 1000,845"
          className={`${streak} stroke-pg-tint`}
          strokeWidth="2"
          opacity=".5"
        />
        <path
          d="M44,20 C104,110 178,214 196,348 C210,486 212,612 300,722 C410,850 655,905 1000,910"
          className={`${streak} stroke-pg-teal`}
          strokeWidth="2"
          opacity=".5"
        />
        <path
          d="M92,60 C160,140 248,236 262,360 C272,480 276,580 352,664 C450,766 680,808 1000,812"
          className={`${streak} stroke-pg-tint`}
          strokeWidth="1.5"
          opacity=".6"
        />
      </g>
    </svg>
  );
}

export function HomeHero({ content, onSearch }: { content: HomeHeroContent; onSearch?: (query: string) => void }) {
  const [query, setQuery] = useState("");
  const { eyebrow, title, intro, search, popular, image } = content;

  return (
    <Section belowNav spacing="none" className="relative overflow-hidden">
      <Container className="relative z-10 grid grid-cols-1 pt-12 pb-14 lg:min-h-140 lg:grid-cols-2 lg:items-center lg:py-18">
        <div className="min-w-0">
          {eyebrow && (
            <motion.div {...fadeUp(0.1)}>
              <Eyebrow>{eyebrow}</Eyebrow>
            </motion.div>
          )}
          <motion.h1
            className="mt-3 text-pg-display text-pg-navy sm:text-6xl sm:leading-tight xl:text-7xl xl:leading-tight"
            {...fadeUp(0.2)}
          >
            {title.text}
            {title.highlight && (
              <em className="relative isolate mx-[0.06em] -mt-[0.12em] -mb-[0.08em] inline-block font-pg-script text-[1.75em] leading-none font-normal whitespace-nowrap text-pg-teal not-italic [-webkit-text-stroke:0.01em_currentColor]">
                {title.highlight}
                <BrushUnderline />
              </em>
            )}
            {title.after}
          </motion.h1>
          <motion.p className="mt-5 max-w-xl text-pg-body-lg text-pg-slate md:text-lg" {...fadeUp(0.35)}>
            {intro}
          </motion.p>
          <motion.form
            className="mt-8 max-w-xl"
            onSubmit={(e) => {
              e.preventDefault();
              onSearch?.(query);
            }}
            {...fadeUp(0.45)}
          >
            <SearchField
              variant="hero"
              label={search.label}
              placeholder={search.placeholder}
              value={query}
              onValueChange={setQuery}
              action={
                <Button type="submit" size="s" className="shrink-0">
                  {search.buttonLabel}
                </Button>
              }
            />
          </motion.form>
          {popular && (
            <motion.div className="mt-4 flex flex-wrap items-center gap-2 text-sm text-pg-slate" {...fadeUp(0.55)}>
              <span id="home-hero-popular">{popular.label}</span>
              <ul aria-labelledby="home-hero-popular" className="contents">
                {popular.topics.map((topic) => (
                  <li key={topic}>
                    <Link
                      to={`/search?q=${encodeURIComponent(topic)}`}
                      className="inline-flex min-h-8 items-center rounded-full border border-pg-line bg-white px-4 text-sm font-medium text-pg-navy no-underline transition-colors hover:border-pg-teal hover:bg-pg-tint"
                    >
                      {topic}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </div>
      </Container>

      <div className="relative -mt-6 lg:absolute lg:inset-y-0 lg:right-0 lg:mt-0 lg:w-1/2">
        <div className="aspect-square overflow-hidden [mask-image:linear-gradient(to_bottom,transparent_0%,black_38%)] sm:aspect-video lg:absolute lg:inset-0 lg:aspect-auto lg:[mask-image:none] lg:[clip-path:url(#home-hero-brush)]">
          <img
            src={image.src}
            alt={image.alt}
            className="h-full w-full -scale-x-100 object-cover object-[50%_0%] sm:object-[50%_25%] lg:object-[50%_30%]"
          />
        </div>
        <BrushStroke />
      </div>
    </Section>
  );
}
