import { Mail, MapPin, Phone } from "lucide-react";
import { siteInfo } from "@/data/site";
import { MotionReveal } from "@/components/ui/motion-reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { ContactForm } from "@/components/forms/contact-form";
import type { SiteSettings } from "@/types/cms";

type ContactSectionProps = {
  settings?: SiteSettings;
};

export function ContactSection({ settings }: ContactSectionProps) {
  return (
    <section id="offices" className="bg-slate-50 py-20">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
        <MotionReveal>
          <SectionHeading
            eyebrow="Contact"
            title="Organisation offices and public connect"
            description="Use this page for central office details, media coordination, membership support, volunteering, and programme information."
          />
          <div className="mt-8 space-y-4">
            <p className="flex gap-3 text-slate-700">
              <MapPin className="shrink-0 text-orange-600" aria-hidden="true" />
              {settings?.address ?? siteInfo.address}
            </p>
            <p className="flex gap-3 text-slate-700">
              <Phone className="shrink-0 text-orange-600" aria-hidden="true" />
              {settings?.phone ?? siteInfo.phone}
            </p>
            <p className="flex gap-3 text-slate-700">
              <Mail className="shrink-0 text-orange-600" aria-hidden="true" />
              {settings?.email ?? siteInfo.email}
            </p>
          </div>
        </MotionReveal>
        <MotionReveal className="rounded-md border border-slate-200 bg-white p-6 shadow-sm">
          <ContactForm />
        </MotionReveal>
      </div>
    </section>
  );
}
