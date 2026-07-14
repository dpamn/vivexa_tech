import { MotionReveal } from "@/components/ui/motion-reveal";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function PageHero({ eyebrow, title, description }: PageHeroProps) {
  return (
    <section className="bg-slate-950 pt-32 text-white sm:pt-36">
      <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <MotionReveal className="max-w-3xl">
          <p className="mb-4 text-sm font-bold uppercase text-orange-300">
            {eyebrow}
          </p>
          <h1 className="text-4xl font-bold tracking-normal sm:text-5xl">
            {title}
          </h1>
          <p className="mt-5 text-lg leading-8 text-slate-200">
            {description}
          </p>
        </MotionReveal>
      </div>
    </section>
  );
}
