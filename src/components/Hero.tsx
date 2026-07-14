import { HeroSection } from "@/components/sections/hero-section";
import { PresidentMessageSection } from "@/components/sections/president-message-section";
import { StatsSection } from "@/components/sections/stats-section";
import { QuickLinksSection } from "@/components/sections/quick-links-section";
import { AboutPreview } from "@/components/sections/about-preview";
import { VisionSection } from "@/components/sections/vision-section";
import { LeadershipSection } from "@/components/sections/leadership-section";
import { NewsSection } from "@/components/sections/news-section";
import { EventsSection } from "@/components/sections/events-section";
import { GallerySection } from "@/components/sections/gallery-section";
import { JourneySection } from "@/components/sections/journey-section";
import { CtaSection } from "@/components/sections/cta-section";
import {
  fallbackHeroBanners,
  fallbackSettings,
  fallbackLeaders,
  fallbackNews,
  fallbackEvents,
  fallbackGallery,
} from "@/data/fallback-cms";
import type {
  HeroBanner,
  SiteSettings,
  LeaderProfile,
  NewsArticle,
  EventItem,
  GalleryImage,
} from "@/types/cms";

type HeroProps = {
  banners?: HeroBanner[];
  settings?: SiteSettings;
  leaders?: LeaderProfile[];
  news?: NewsArticle[];
  events?: EventItem[];
  gallery?: GalleryImage[];
};

export default function Hero({
  banners = fallbackHeroBanners,
  settings = fallbackSettings,
  leaders = fallbackLeaders,
  news = fallbackNews,
  events = fallbackEvents,
  gallery = fallbackGallery,
}: HeroProps) {
  return (
    <>
      <HeroSection banners={banners} />
      <PresidentMessageSection settings={settings} />
      <StatsSection />
      <QuickLinksSection />
      <AboutPreview />
      <VisionSection />
      <LeadershipSection leaders={leaders.slice(0, 4)} />
      <JourneySection />
      <NewsSection news={news} />
      <EventsSection events={events} />
      <GallerySection gallery={gallery} />
      <CtaSection />
    </>
  );
}
