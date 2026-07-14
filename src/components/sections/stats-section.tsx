import { stats } from "@/data/content";
import { MotionReveal } from "@/components/ui/motion-reveal";

export function StatsSection() {
  return (
    <section className="bg-white py-12">
      <div className="mx-auto grid max-w-7xl gap-4 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        {stats.map((stat, index) => (
          <MotionReveal
            key={stat.label}
            delay={index * 0.05}
            className="rounded-md border border-slate-200 bg-white p-5 shadow-sm"
          >
            <p className="text-3xl font-black text-slate-950">{stat.value}</p>
            <h3 className="mt-2 font-bold text-slate-900">{stat.label}</h3>
            <p className="mt-1 text-sm leading-6 text-slate-600">
              {stat.detail}
            </p>
          </MotionReveal>
        ))}
      </div>
    </section>
  );
}
