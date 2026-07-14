import { LeadershipSection } from "@/components/sections/leadership-section";
import { PageHero } from "@/components/shared/page-hero";
import { createMetadata } from "@/lib/utils";
import { pages } from "@/data/site";
import { getLeaders } from "@/services/public-content";

export const metadata = createMetadata(
  pages.leadership.title,
  pages.leadership.description
);

export default async function LeadershipPage() {
  const leaders = await getLeaders();

  return (
    <>
      <PageHero
        eyebrow="Leadership"
        title="Leadership and organisational responsibilities"
        description="Profiles for founders, national leadership, and senior organisational guides in a reusable, image-led layout."
      />
      <LeadershipSection leaders={leaders} />
    </>
  );
}
