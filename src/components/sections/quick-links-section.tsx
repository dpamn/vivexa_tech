import {
  BookOpen,
  Handshake,
  Landmark,
  Megaphone,
  Newspaper
} from "lucide-react";
import { MotionReveal } from "@/components/ui/motion-reveal";

const quickLinks = [
  { label: "Join as Volunteer", href: "/join-party", icon: Handshake },
  { label: "Media Resources", href: "/news-updates", icon: Newspaper },
  { label: "Organisation & Offices", href: "/contact#offices", icon: Landmark },
  { label: "Policy Documents", href: "/vision-mission", icon: BookOpen },
  { label: "Public Programmes", href: "/gallery", icon: Megaphone }
];

export function QuickLinksSection() {
  return (
    <section className="bg-white py-14">
      <div className="mx-auto grid max-w-7xl gap-4 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-3 lg:px-8">
        {quickLinks.map((link, index) => {
          const Icon = link.icon;
          return (
            <MotionReveal key={link.label} delay={index * 0.04}>
              <a
                href={link.href}
                className="flex min-h-24 items-center gap-4 rounded-md border border-slate-200 bg-white p-5 shadow-sm transition hover:border-orange-300 hover:shadow-md"
              >
                <span className="grid h-12 w-12 place-items-center rounded-md bg-orange-50 text-orange-700">
                  <Icon aria-hidden="true" />
                </span>
                <span className="font-bold text-slate-950">{link.label}</span>
              </a>
            </MotionReveal>
          );
        })}
      </div>
    </section>
  );
}
