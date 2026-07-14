import Image from "next/image";
import { notFound } from "next/navigation";
import { CalendarDays, MapPin } from "lucide-react";
import { createMetadata } from "@/lib/utils";
import { getEventBySlug } from "@/services/public-content";

type EventDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: EventDetailPageProps) {
  const { slug } = await params;
  const event = await getEventBySlug(slug);
  return createMetadata(event?.seoTitle ?? event?.title ?? "Event", event?.seoDescription ?? event?.description);
}

export default async function EventDetailPage({ params }: EventDetailPageProps) {
  const { slug } = await params;
  const event = await getEventBySlug(slug);

  if (!event) {
    notFound();
  }

  return (
    <article className="bg-white pb-20 pt-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="relative aspect-[16/9] overflow-hidden rounded-md bg-slate-200">
          <Image
            src={event.banner.url}
            alt={event.banner.alt ?? event.title}
            fill
            priority
            sizes="(min-width: 1024px) 768px, 100vw"
            className="object-cover"
          />
        </div>
        <div className="mt-8">
          <p className="inline-flex rounded-md bg-orange-100 px-3 py-1 text-sm font-bold uppercase text-orange-700">
            Event
          </p>
          <h1 className="mt-4 text-4xl font-black tracking-normal text-slate-950">
            {event.title}
          </h1>
          <div className="mt-5 flex flex-wrap gap-4 text-sm font-semibold text-slate-600">
            <span className="inline-flex items-center gap-2">
              <CalendarDays size={16} aria-hidden="true" />
              {new Date(event.eventDate).toLocaleDateString("en-IN", {
                day: "numeric",
                month: "long",
                year: "numeric"
              })}
            </span>
            <span className="inline-flex items-center gap-2">
              <MapPin size={16} aria-hidden="true" />
              {event.location}
            </span>
          </div>
          <p className="mt-8 whitespace-pre-line text-lg leading-8 text-slate-700">
            {event.description}
          </p>
        </div>
      </div>
    </article>
  );
}
