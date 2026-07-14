import Image from "next/image";
import { Quote } from "lucide-react";
import { fallbackSettings } from "@/data/fallback-cms";
import { MotionReveal } from "@/components/ui/motion-reveal";
import type { SiteSettings } from "@/types/cms";

type PresidentMessageSectionProps = {
  settings?: SiteSettings;
};

export function PresidentMessageSection({ settings = fallbackSettings }: PresidentMessageSectionProps) {
  const message = settings.presidentMessage;

  return (
    <section className="bg-white py-20">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:px-8">
        <MotionReveal className="relative overflow-hidden rounded-md bg-slate-100">
          <div className="relative aspect-[4/5]">
            <Image
              src={message.image?.url ?? fallbackSettings.presidentMessage.image?.url ?? ""}
              alt={message.leaderName}
              fill
              sizes="(min-width: 1024px) 38vw, 100vw"
              className="object-cover"
            />
          </div>
        </MotionReveal>
        <MotionReveal>
          <p className="inline-flex rounded-md bg-orange-100 px-3 py-1 text-sm font-bold uppercase text-orange-700">
            Party President Message
          </p>
          <h2 className="mt-4 text-3xl font-black tracking-normal text-slate-950 sm:text-5xl">
            {message.title}
          </h2>
          <div className="mt-6 flex gap-4">
            <Quote className="mt-1 shrink-0 text-orange-600" aria-hidden="true" />
            <p className="text-lg leading-8 text-slate-700">{message.message}</p>
          </div>
          <div className="mt-6 border-l-4 border-orange-500 pl-4">
            <p className="font-bold text-slate-950">{message.leaderName}</p>
            <p className="text-sm text-slate-600">{message.designation}</p>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
