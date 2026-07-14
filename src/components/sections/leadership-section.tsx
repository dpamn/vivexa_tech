import Image from "next/image";
import { fallbackLeaders } from "@/data/fallback-cms";
import { MotionReveal } from "@/components/ui/motion-reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import type { LeaderProfile } from "@/types/cms";

type LeadershipSectionProps = {
  leaders?: LeaderProfile[];
};

export function LeadershipSection({ leaders = fallbackLeaders }: LeadershipSectionProps) {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Leadership"
          title="Founders, presidents, and organisational stewards"
          description="A leadership section inspired by the reference site's founders, national president, and party presidents blocks, rebuilt as accessible cards."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {leaders.map((leader, index) => (
            <MotionReveal
              key={leader.name}
              delay={index * 0.05}
              className="overflow-hidden rounded-md border border-slate-200 bg-white shadow-sm"
            >
              <div className="relative aspect-[4/3]">
                <Image
                  src={leader.photo.url}
                  alt={leader.name}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="p-5">
                <p className="text-xs font-bold uppercase text-orange-600">
                  {leader.designation}
                </p>
                <h3 className="mt-2 text-lg font-bold text-slate-950">
                  {leader.name}
                </h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {leader.biography}
                </p>
              </div>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
