import { CheckCircle2 } from "lucide-react";
import { missionPillars } from "@/data/content";
import { MotionReveal } from "@/components/ui/motion-reveal";
import { SectionHeading } from "@/components/ui/section-heading";

const missionPoints = [
  "Strengthen local participation through district and booth-level teams.",
  "Communicate public policy with clarity, speed, and transparency.",
  "Use technology to make membership, donations, and feedback easier.",
  "Promote service programmes across education, health, youth, and women-led development."
];

export function VisionSection() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <MotionReveal>
          <SectionHeading
            eyebrow="Vision"
            title="A confident, inclusive, and developed Bharat"
            description="The organisation's vision is rooted in service, national unity, opportunity, and dignity for every citizen."
          />
          <div className="mt-8 rounded-md bg-slate-950 p-6 text-white">
            <h3 className="text-xl font-bold">Mission Priorities</h3>
            <ul className="mt-5 space-y-3">
              {missionPoints.map((point) => (
                <li
                  key={point}
                  className="flex gap-3 text-sm leading-6 text-slate-200"
                >
                  <CheckCircle2
                    className="mt-0.5 shrink-0 text-orange-300"
                    size={18}
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </MotionReveal>
        <div className="grid gap-4 sm:grid-cols-2">
          {missionPillars.map((pillar, index) => (
            <MotionReveal
              key={pillar.title}
              delay={index * 0.05}
              className="rounded-md border border-slate-200 bg-slate-50 p-6"
            >
              <h3 className="font-bold text-slate-950">{pillar.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                {pillar.description}
              </p>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
