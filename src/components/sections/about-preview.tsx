import { Flag, Handshake, HeartHandshake, ShieldCheck } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { MotionReveal } from "@/components/ui/motion-reveal";
import { SectionHeading } from "@/components/ui/section-heading";

const values = [
  {
    title: "Nation First",
    text: "Every programme is evaluated by its contribution to national unity, prosperity, and public trust.",
    icon: Flag
  },
  {
    title: "Antyodaya",
    text: "Policy and service delivery focus on the last person in the queue and underserved communities.",
    icon: HeartHandshake
  },
  {
    title: "Transparent Organisation",
    text: "Clear public communication, accountable leadership, and accessible office structures.",
    icon: ShieldCheck
  },
  {
    title: "Citizen Participation",
    text: "Membership, volunteering, local forums, and feedback loops keep the organisation connected.",
    icon: Handshake
  }
];

export function AboutPreview() {
  return (
    <section className="bg-slate-50 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <MotionReveal>
            <SectionHeading
              eyebrow="About us"
              title="A cleaner structure for a large public organisation"
              description="The reference site carries a strong public-service information architecture. This rebuild keeps that depth while making each section easier to scan, navigate, and maintain."
            />
            <ButtonLink
              href="/about-us"
              className="mt-6 border-orange-200 bg-orange-50 text-orange-800 hover:border-orange-300 hover:bg-orange-100 hover:text-orange-900"
              variant="outline"
            >
              Read About Us
            </ButtonLink>
          </MotionReveal>
          <div className="grid gap-4 sm:grid-cols-2">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <MotionReveal
                  key={value.title}
                  delay={index * 0.05}
                  className="rounded-md border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <Icon className="text-orange-600" aria-hidden="true" />
                  <h3 className="mt-4 text-lg font-bold text-slate-950">
                    {value.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {value.text}
                  </p>
                </MotionReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
