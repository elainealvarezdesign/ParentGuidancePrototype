import type { Cta, Media, Title } from "./types";
import imgHero from "@/imports/CreateLivePrototypeWithTransitions/5adf607043d952ed1bbbfdfe5254ee778ed8a6e8.png";
import imgStart from "@/imports/mhs/grandmother-grandchildren.jpg";
import imgSeries from "@/imports/HomePagePgV2/b75247b5542e76cdf5c675041b7a6e465e33ef23.png";
import imgCoaching from "@/imports/HomePagePgV2/debf8187f5722e2bc3e9c2869fc7308cfe71f1fc.png";
import imgCourses from "@/imports/HomePagePgV2/2efa62174bfcf85665907842ba36899e44e02fe9.png";
import imgTherapist from "@/imports/HomePagePgV2/277938b24e46ee2598e5638b70da775e75a5d182.png";
import imgNewsletterBase from "@/imports/HomePagePgV2/0400e3bb3f86c98e80e3ad89c6a42fc531e57c9c.png";
import imgNewsletter from "@/imports/HomePagePgV2/bd9781c81c132f9b40ead46dd75d71ac773882a9.png";
import imgStaffGuidance from "@/imports/StaffGuidance.png";
import imgElizaChat from "@/imports/elizachat_logo_horizontal.svg";
import imgQBUnited from "@/imports/QB_united-1.png";
import imgHopeSquad from "@/imports/HopeSquad-1.png";
import imgCookCenter from "@/imports/CCHC_Logo-greyscale-1.png";
import imgFeatureBase from "@/imports/HomePagePgV2/ece298d0ec2c16f10310d45724b276a6035cb503.png";
import imgTrusted from "@/imports/HomePagePgV2/fb9567d2a70815a5c0307df9118cb49c401b72a3.png";
import imgExpert from "@/imports/HomePagePgV2/40e0ae4f954f871b7087c4354f1c8d0bf5926225.png";
import imgSupport from "@/imports/HomePagePgV2/dabd6f5341bd78f44bfe8771b4f0e2a23c9565f1.png";
import type { ResourceTilesContent } from "@/sections/ResourceTiles";
import type { FeatureRowsContent } from "@/sections/FeatureRows";
import type { HomeHeroContent } from "@/sections/HomeHero";
import type { ServiceCardsContent } from "@/sections/ServiceCards";
import type { GuidedStartContent } from "@/sections/GuidedStart";
import type { TrustColumnsContent } from "@/sections/TrustColumns";
import type { FaqContent } from "@/sections/FaqSection";
import type { PartnersContent } from "@/sections/PartnersStrip";
import type { NewsletterContent } from "@/sections/NewsletterSection";

/* Home page content (route "/"). The page is: HomeHero → ServiceCards → GuidedStart → TrustColumns →
 * FaqSection → PartnersStrip → NewsletterSection. See docs/system/pages/home.md. */

const title = (text: string, highlight?: string, after?: string): Title => ({ text, highlight, after });
const decorative = (src: string): Media => ({ src, alt: "" });

export const homeHero: HomeHeroContent = {
  eyebrow: "Practical support for every stage",
  title: title("Real guidance for ", "everyday", " parenting."),
  intro: "Trusted guidance, practical tips and expert resources for the moments every family goes through.",
  search: {
    label: "Search resources",
    placeholder: "Search for a topic (e.g. anxiety, behavior, school…)",
    buttonLabel: "Search",
  },
  popular: { label: "Popular:", topics: ["Anxiety", "Sleep", "Screen time", "School stress"] },
  image: { src: imgHero, alt: "A mother and her daughter smiling at each other on the sofa" },
};

export const homeServices: ServiceCardsContent = {
  eyebrow: "Explore our resources",
  title: "How can we help you today?",
  intro: "Choose the type of support that fits your needs.",
  services: [
    {
      badge: "Live sessions",
      title: "Mental Health Series",
      description: "Live sessions with experts on the topics families face most.",
      image: decorative(imgSeries),
      cta: { label: "Explore", to: "/mental-health-series" },
    },
    {
      badge: "1:1 support",
      title: "Parent Coaching",
      description: "One-on-one support to build confidence and lasting change.",
      image: decorative(imgCoaching),
      cta: { label: "Explore", to: "/parent-coaching" },
    },
    {
      badge: "Self-paced",
      title: "On-Demand Courses",
      description: "Short, practical courses you can watch at your own pace.",
      image: decorative(imgCourses),
      cta: { label: "Explore", to: "/on-demand-courses" },
    },
    {
      badge: "Q&A",
      title: "Ask a Therapist",
      description: "Get answers to your questions from licensed therapists.",
      image: decorative(imgTherapist),
      cta: { label: "Explore", to: "/ask-a-therapist" },
    },
  ],
  more: { label: "View all resources", to: "/search" },
};

export const homeStart: GuidedStartContent = {
  eyebrow: "Not sure where to start?",
  title: "Tell us what's on your mind.",
  body: "Take a short quiz to get recommendations based on your family's needs, or search topics and browse resources.",
  // Open item: the quiz does not exist yet, so the button has no destination (docs/system/pages/home.md).
  primary: { label: "Take the quiz" },
  secondary: { label: "Search resources", to: "/search" },
  note: { text: "Have a quick question?", link: { label: "Read the FAQ", to: "/#faq" } },
  image: { src: imgStart, alt: "A grandmother building a paper model with her two grandchildren" },
};

export const homeTrust: TrustColumnsContent = {
  eyebrow: "Built on real clinical experience",
  title: "Trusted support for real families.",
  intro:
    "We believe every parent deserves access to expert guidance. Our resources draw on real clinical experience and are designed with your family in mind.",
  items: [
    {
      icon: "people",
      title: "Trusted by parents",
      body: "Developed by leading mental health professionals with families at the center.",
      note: "Made for families",
    },
    {
      icon: "shield",
      title: "Expert guidance",
      body: "Access evidence-based resources you can trust, anytime, at your own pace.",
      note: "Day or night",
    },
    {
      icon: "heart",
      title: "Real support for you",
      body: "Because every family deserves to feel supported.",
      note: "Always here",
    },
  ],
};

/* Sections of the previous home, kept in the catalog (Storybook) until the system decides to retire them. */
export const homeResources: ResourceTilesContent = {
  tiles: [
    {
      title: "Mental Health\nSeries",
      description: "Live sessions with experts on the topics families face most",
      image: decorative(imgSeries),
      dim: true,
      to: "/mental-health-series",
    },
    {
      title: "Coaching for\nLasting changes",
      description: "One-on-one support from a coach to build lasting habits at home",
      image: decorative(imgCoaching),
      to: "/parent-coaching",
    },
    {
      title: "On-demand\nCourses",
      description: "Short video courses you can watch at your own pace",
      image: decorative(imgCourses),
      dim: true,
      to: "/on-demand-courses",
    },
    {
      title: "Ask a\nTherapist",
      description: "Get answers to your questions from licensed therapists",
      image: decorative(imgTherapist),
      to: "/ask-a-therapist",
    },
  ],
  more: { label: "view more", to: "/mental-health-series" } satisfies Cta,
};

export const homeWhy: FeatureRowsContent = {
  eyebrow: "Why",
  title: "Built on real clinical experience",
  intro:
    "We believe every parent deserves access to expert guidance. Our resources are built on real clinical experience and designed with your family in mind.",
  imageBase: decorative(imgFeatureBase),
  rows: [
    {
      title: "Trusted by Parents",
      description: "Developed by leading mental health professionals with years of clinical practice",
      image: decorative(imgTrusted),
    },
    {
      title: "Expert Guidance",
      description: "Access support whenever you need it, day or night, at your own pace",
      image: decorative(imgExpert),
    },
    {
      title: "Real Support for You",
      description: "Get answers when your child needs them most",
      image: decorative(imgSupport),
    },
  ],
};

export const homeFaq: FaqContent = {
  id: "faq",
  title: "Frequently Asked Questions",
  items: [
    {
      question: "How long is this program?",
      answer:
        "Mental health support doesn't have a timeline and neither does our program. While the initial Parenting with Purpose roadmap is expected to take around 4 weeks to complete, we offer ongoing support as long as you need it.",
      defaultOpen: true,
    },
    {
      question: "What can I expect from a meeting with my coach?",
      answer:
        "Each coaching session is personalized to your family's unique needs and goals. Your coach will listen actively, offer evidence-based strategies, and help you develop an action plan that fits your lifestyle.",
    },
    {
      question: "How often can I message my coach?",
      answer:
        "You can message your coach at any time through our platform. Most coaches respond within a few hours during business hours, and within 24 hours at other times.",
    },
    {
      question: "How often will I meet with my coach?",
      answer:
        "Meeting frequency is flexible and based on your needs. Most families start with weekly sessions and adjust from there.",
    },
    {
      question: "What happens in a typical session?",
      answer: "Sessions typically include a check-in, goal review, new strategies, and a plan for the week ahead.",
    },
    { question: "Is messaging limited?", answer: "Messaging is unlimited — reach out whenever something comes up." },
    {
      question: "How long until we deliver your first blog post?",
      answer:
        "Our team reviews your intake information and typically delivers the first resource within 48 hours of enrollment.",
    },
  ],
};

export const homePartners: PartnersContent = {
  title: "Our passionate partners",
  logos: [
    { src: imgQBUnited, alt: "QB United", height: 44 },
    { src: imgHopeSquad, alt: "Hope Squad", height: 44 },
    { src: imgCookCenter, alt: "Cook Center for Human Connection", height: 48 },
    { src: imgStaffGuidance, alt: "Staff Guidance", height: 44 },
    { src: imgElizaChat, alt: "Eliza Chat", height: 40 },
  ],
};

export const homeNewsletter: NewsletterContent = {
  title: "Join Us!",
  body: "Subscribe to our weekly newsletter and be a part of our journey to self discovery and love.",
  image: decorative(imgNewsletter),
  imageBase: decorative(imgNewsletterBase),
  successMessage: "Thanks for subscribing!",
};
