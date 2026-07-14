import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { MotionReveal } from "@/components/ui/motion-reveal";

export function CtaSection() {
  return (
    <section className="bg-orange-600 py-16 text-white">
      <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-[1fr_auto] lg:items-center lg:px-8">
        <MotionReveal>
          <h2 className="text-3xl font-bold tracking-normal">
            Join the journey of public service
          </h2>
          <p className="mt-3 max-w-3xl text-orange-50">
            Become a volunteer, participate in local programmes, or connect
            with the organisation for civic initiatives.
          </p>
        </MotionReveal>
        <MotionReveal>
          <ButtonLink
            href="/join-party"
            variant="secondary"
            className="bg-slate-950 hover:bg-slate-900"
          >
            Get Involved <ArrowRight size={18} aria-hidden="true" />
          </ButtonLink>
        </MotionReveal>
      </div>
    </section>
  );
}
