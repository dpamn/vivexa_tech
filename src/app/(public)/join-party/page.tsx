import { ContactForm } from "@/components/forms/contact-form";
import { PageHero } from "@/components/shared/page-hero";
import { createMetadata } from "@/lib/utils";
import { pages } from "@/data/site";

export const metadata = createMetadata(
  pages.join.title,
  pages.join.description
);

export default function JoinPartyPage() {
  return (
    <>
      <PageHero
        eyebrow="Join Party"
        title="Become a member or volunteer"
        description="Submit your details to connect with local teams, membership coordinators, and public service programmes."
      />
      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-md border border-slate-200 bg-white p-6 shadow-sm">
            <ContactForm mode="join" />
          </div>
        </div>
      </section>
    </>
  );
}
