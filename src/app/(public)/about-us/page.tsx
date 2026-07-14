import { AboutPreview } from "@/components/sections/about-preview";
import { JourneySection } from "@/components/sections/journey-section";
import { StatsSection } from "@/components/sections/stats-section";
import { PageHero } from "@/components/shared/page-hero";
import { createMetadata } from "@/lib/utils";
import { pages } from "@/data/site";

export const metadata = createMetadata(
  pages.about.title,
  pages.about.description
);

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="Organisation, philosophy, and public service"
        description="A modern political organisation structure inspired by the reference site's party, journey, and public-service sections."
      />
      <StatsSection />
      <AboutPreview />
      <JourneySection />
    </>
  );
}
