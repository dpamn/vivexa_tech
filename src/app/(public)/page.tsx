import { AboutPreview } from "@/components/sections/about-preview";
import { CtaSection } from "@/components/sections/cta-section";
import { EventsSection } from "@/components/sections/events-section";
import { GallerySection } from "@/components/sections/gallery-section";
import { HeroSection } from "@/components/sections/hero-section";
import { LeadershipSection } from "@/components/sections/leadership-section";
import { NewsSection } from "@/components/sections/news-section";
import { PresidentMessageSection } from "@/components/sections/president-message-section";
import { QuickLinksSection } from "@/components/sections/quick-links-section";
import { StatsSection } from "@/components/sections/stats-section";
import { VisionSection } from "@/components/sections/vision-section";
import { createMetadata } from "@/lib/utils";
import { pages } from "@/data/site";
import { getHomeContent } from "@/services/public-content";

export const metadata = createMetadata(
  pages.home.title,
  pages.home.description
);

export default async function HomePage() {
  const content = await getHomeContent();

  return (
    <>
      <HeroSection banners={content.heroBanners} />
      <PresidentMessageSection settings={content.settings} />
      <StatsSection />
      <QuickLinksSection />
      <AboutPreview />
      <VisionSection />
      <LeadershipSection leaders={content.leaders.slice(0, 4)} />
      <NewsSection news={content.news} />
      <EventsSection events={content.events} />
      <GallerySection gallery={content.gallery} />
      <CtaSection />
    </>
  );
}
