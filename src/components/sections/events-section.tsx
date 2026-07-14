import Image from "next/image";
import Link from "next/link";
import { CalendarDays, MapPin } from "lucide-react";
import { fallbackEvents } from "@/data/fallback-cms";
import { MotionReveal } from "@/components/ui/motion-reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import type { EventItem } from "@/types/cms";

type EventsSectionProps = {
  events?: EventItem[];
};

export function EventsSection({ events = fallbackEvents }: EventsSectionProps) {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Events"
          title="Upcoming programmes and public events"
          description="Event listings are managed from the admin CMS with location, date, description, and banner image."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {events.map((event, index) => (
            <MotionReveal
              key={event.slug}
              delay={index * 0.05}
              className="overflow-hidden rounded-md border border-slate-200 bg-white shadow-sm"
            >
              <Link href={`/events/${event.slug}`} className="block">
                <div className="relative aspect-[16/10] bg-slate-200">
                  <Image
                    src={event.banner.url}
                    alt={event.banner.alt ?? event.title}
                    fill
                    sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-bold leading-6 text-slate-950">{event.title}</h3>
                  <p className="mt-3 flex items-center gap-2 text-sm text-slate-500">
                    <CalendarDays size={15} aria-hidden="true" />
                    {new Date(event.eventDate).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                      year: "numeric"
                    })}
                  </p>
                  <p className="mt-2 flex items-center gap-2 text-sm text-slate-500">
                    <MapPin size={15} aria-hidden="true" />
                    {event.location}
                  </p>
                  <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-600">
                    {event.description}
                  </p>
                </div>
              </Link>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
