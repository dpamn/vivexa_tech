import Link from "next/link";
import { PageHero } from "@/components/shared/page-hero";
import { createMetadata } from "@/lib/utils";
import { pages, siteInfo } from "@/data/site";

export const metadata = createMetadata(
  pages.donate.title,
  pages.donate.description
);

export default function DonatePage() {
  return (
    <>
      <PageHero
        eyebrow="Donate"
        title="Support party programmes"
        description="Connect with the contribution support team for authorised donation channels, receipt support, and programme contribution details."
      />
      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-3">
            {[
              "Authorised donation guidance",
              "Receipt and compliance support",
              "Programme contribution details"
            ].map((title) => (
              <div key={title} className="rounded-md border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="text-lg font-bold text-slate-950">{title}</h2>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  The party office will share the correct contribution process and confirm required details.
                </p>
              </div>
            ))}
          </div>
          <div className="mt-8 rounded-md border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold text-slate-950">Donation Support</h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              Email {siteInfo.email} or call {siteInfo.phone} for donation assistance.
            </p>
            <Link
              href="/contact"
              className="mt-5 inline-flex h-11 items-center rounded-md bg-orange-600 px-5 text-sm font-bold text-white hover:bg-orange-700"
            >
              Contact Donation Team
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
