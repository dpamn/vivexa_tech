import { timeline } from "@/data/content";
import { MotionReveal } from "@/components/ui/motion-reveal";
import { SectionHeading } from "@/components/ui/section-heading";

export function JourneySection() {
  return (
    <section id="journey" className="bg-slate-950 py-20 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our journey"
          title="A timeline designed for reading, not scroll locking"
          description="The reference used a full-screen carousel from 1951 to 2024. This version keeps the narrative but makes it responsive and accessible."
          className="[&_h2]:text-white [&_p:last-child]:text-slate-300"
        />
        <div className="mt-10 grid gap-4 lg:grid-cols-5">
          {timeline.map((item, index) => (
            <MotionReveal
              key={item.year}
              delay={index * 0.06}
              className="rounded-md border border-white/10 bg-white/5 p-5"
            >
              <p className="text-3xl font-black text-orange-300">
                {item.year}
              </p>
              <h3 className="mt-4 text-lg font-bold">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-300">
                {item.description}
              </p>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
