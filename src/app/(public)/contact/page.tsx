import { ContactSection } from "@/components/sections/contact-section";
import { PageHero } from "@/components/shared/page-hero";
import { createMetadata } from "@/lib/utils";
import { pages } from "@/data/site";
import { getSettings } from "@/services/public-content";

export const metadata = createMetadata(
  pages.contact.title,
  pages.contact.description
);

export default async function ContactPage() {
  const settings = await getSettings();

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Organisation offices and public enquiries"
        description="Central office details, public enquiry form, membership support, and volunteer contact flow."
      />
      <ContactSection settings={settings} />
    </>
  );
}
