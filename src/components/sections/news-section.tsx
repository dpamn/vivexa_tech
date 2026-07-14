import Image from "next/image";
import Link from "next/link";
import { CalendarDays } from "lucide-react";
import { fallbackNews } from "@/data/fallback-cms";
import { MotionReveal } from "@/components/ui/motion-reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import type { NewsArticle } from "@/types/cms";

type NewsSectionProps = {
  news?: NewsArticle[];
};

const categoryLabel: Record<NewsArticle["category"], string> = {
  "press-release": "Press Release",
  speech: "Speech",
  article: "Article",
  update: "Update"
};

export function NewsSection({ news = fallbackNews }: NewsSectionProps) {
  return (
    <section className="bg-slate-50 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Media resources"
          title="News, speeches, articles, and public updates"
          description="A modernised version of the reference media block with readable cards and consistent metadata."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {news.map((item, index) => (
            <MotionReveal
              key={item.title}
              delay={index * 0.05}
              className="overflow-hidden rounded-md border border-slate-200 bg-white shadow-sm"
            >
              <Link href={`/news-updates/${item.slug}`} className="block">
                <div className="relative aspect-[16/10] bg-slate-200">
                  <Image
                    src={item.featuredImage.url}
                    alt={item.featuredImage.alt ?? item.title}
                    fill
                    sizes="(min-width: 1280px) 25vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-5">
                  <p className="text-xs font-bold uppercase text-orange-600">
                    {categoryLabel[item.category]}
                  </p>
                  <h3 className="mt-2 text-lg font-bold leading-6 text-slate-950">
                    {item.title}
                  </h3>
                  <p className="mt-3 flex items-center gap-2 text-sm text-slate-500">
                    <CalendarDays size={15} aria-hidden="true" />
                    {new Date(item.publishDate).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                      year: "numeric"
                    })}
                  </p>
                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    {item.excerpt}
                  </p>
                </div>
              </Link>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
