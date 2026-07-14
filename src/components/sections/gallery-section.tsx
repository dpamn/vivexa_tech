import Image from "next/image";
import { fallbackGallery } from "@/data/fallback-cms";
import { MotionReveal } from "@/components/ui/motion-reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import type { GalleryImage } from "@/types/cms";

type GallerySectionProps = {
  gallery?: GalleryImage[];
};

export function GallerySection({ gallery = fallbackGallery }: GallerySectionProps) {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Gallery"
          title="Campaigns, service, and organisational moments"
          description="The reference separates photo and video galleries. This page-ready gallery uses consistent image cards and location labels."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {gallery.map((item, index) => (
            <MotionReveal
              key={item.title}
              delay={index * 0.04}
              className="group overflow-hidden rounded-md border border-slate-200 bg-white shadow-sm"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-slate-200">
                <Image
                  src={item.image.url}
                  alt={item.image.alt ?? item.title}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <p className="text-xs font-bold uppercase text-orange-600">
                  {item.category}
                </p>
                <h3 className="mt-2 text-lg font-bold text-slate-950">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600">{item.caption}</p>
              </div>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
