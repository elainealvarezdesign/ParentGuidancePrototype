import { homeFaq, homeHero, homeNewsletter, homePartners, homeServices, homeStart, homeTrust } from "@/content/home";
import { useNavigate } from "react-router";
import { HomeHero } from "@/sections/HomeHero";
import { ServiceCards } from "@/sections/ServiceCards";
import { GuidedStart } from "@/sections/GuidedStart";
import { TrustColumns } from "@/sections/TrustColumns";
import { FaqSection } from "@/sections/FaqSection";
import { PartnersStrip } from "@/sections/PartnersStrip";
import { NewsletterSection } from "@/sections/NewsletterSection";

/* Home ("/"). Recipe: docs/system/pages/home.md. A page is only a list of sections fed with content. */
export default function HomePage() {
  const navigate = useNavigate();
  return (
    <>
      <HomeHero
        content={homeHero}
        onSearch={(q) => navigate(q.trim() ? `/search?q=${encodeURIComponent(q.trim())}` : "/search")}
      />
      <ServiceCards content={homeServices} />
      <GuidedStart content={homeStart} />
      <TrustColumns content={homeTrust} />
      <FaqSection content={homeFaq} />
      <PartnersStrip content={homePartners} />
      <NewsletterSection content={homeNewsletter} />
    </>
  );
}
