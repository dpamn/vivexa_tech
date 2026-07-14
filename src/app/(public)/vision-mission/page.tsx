import { CtaSection } from "@/components/sections/cta-section";
import { VisionSection } from "@/components/sections/vision-section";
import { PageHero } from "@/components/shared/page-hero";
import { createMetadata } from "@/lib/utils";
import { pages } from "@/data/site";

export const metadata = createMetadata(
  pages.vision.title,
  pages.vision.description
);

export default function VisionMissionPage() {
  return (
    <>
      <PageHero
        eyebrow="Vision & Mission"
        title="Values that guide policy and service"
        description="A clear statement of purpose, mission priorities, and organisational values for citizens and volunteers."
      />
      <VisionSection />
      <CtaSection />
    </>
  );
}
