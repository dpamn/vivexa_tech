import { GallerySection } from "@/components/sections/gallery-section";
import { PageHero } from "@/components/shared/page-hero";
import { createMetadata } from "@/lib/utils";
import { pages } from "@/data/site";
import { getGallery } from "@/services/public-content";

export const metadata = createMetadata(
  pages.gallery.title,
  pages.gallery.description
);

export default async function GalleryPage() {
  const gallery = await getGallery();

  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="Photo stories from programmes and public events"
        description="A responsive media gallery for campaign moments, leadership forums, and service activities."
      />
      <GallerySection gallery={gallery} />
    </>
  );
}
