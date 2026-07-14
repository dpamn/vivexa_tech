import { EventsSection } from "@/components/sections/events-section";
import { PageHero } from "@/components/shared/page-hero";
import { createMetadata } from "@/lib/utils";
import { pages } from "@/data/site";
import { getEvents } from "@/services/public-content";

export const metadata = createMetadata(
  pages.events.title,
  pages.events.description
);

export default async function EventsPage() {
  const events = await getEvents();

  return (
    <>
      <PageHero
        eyebrow="Events"
        title="Upcoming events and public programmes"
        description="Browse upcoming organisational programmes, meetings, outreach activities, and public events."
      />
      <EventsSection events={events} />
    </>
  );
}
