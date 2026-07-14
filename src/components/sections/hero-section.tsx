import Image from "next/image";
import { ArrowRight, CalendarDays } from "lucide-react";
import { fallbackHeroBanners } from "@/data/fallback-cms";
import { ButtonLink } from "@/components/ui/button-link";
import { MotionReveal } from "@/components/ui/motion-reveal";
import type { HeroBanner } from "@/types/cms";

type HeroSectionProps = {
  banners?: HeroBanner[];
};

export function HeroSection({ banners = fallbackHeroBanners }: HeroSectionProps) {
  const slide = banners[0] ?? fallbackHeroBanners[0];

  return (
    <section className="relative min-h-[92dvh] overflow-hidden bg-slate-950 text-white">
      <Image
        src={slide.image.url}
        alt={slide.image.alt ?? slide.heading}
        fill
        priority
        sizes="100vw"
        className="object-cover opacity-55"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-slate-950/45 to-slate-950" />
      <div className="relative mx-auto flex min-h-[92dvh] max-w-7xl flex-col justify-end px-4 pb-20 pt-36 sm:px-6 lg:px-8">
        <MotionReveal className="max-w-3xl">
          <p className="mb-4 inline-flex rounded-md bg-orange-500 px-3 py-1 text-sm font-bold uppercase text-white">
            {slide.buttonText}
          </p>
          <h1 className="text-4xl font-black tracking-normal sm:text-6xl lg:text-7xl">
            {slide.heading}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-100">
            {slide.subheading}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={slide.buttonHref}>
              {slide.buttonText} <ArrowRight aria-hidden="true" size={18} />
            </ButtonLink>
            <ButtonLink
              href="/news-updates"
              variant="outline"
              className="border-white/30 bg-white/10 text-white hover:bg-white hover:text-slate-950"
            >
              Latest Updates <CalendarDays aria-hidden="true" size={18} />
            </ButtonLink>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
