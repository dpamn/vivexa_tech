import { NewsSection } from "@/components/sections/news-section";
import { PageHero } from "@/components/shared/page-hero";
import { createMetadata } from "@/lib/utils";
import { pages } from "@/data/site";
import { getNews } from "@/services/public-content";
import type { NewsArticle } from "@/types/cms";

export const metadata = createMetadata(
  pages.news.title,
  pages.news.description
);

type NewsUpdatesPageProps = {
  searchParams?: Promise<{ category?: string }>;
};

const categoryLabels: Record<NewsArticle["category"], string> = {
  "press-release": "Press Releases",
  speech: "Speeches",
  article: "Articles",
  update: "Updates"
};

const categoryValues = new Set(Object.keys(categoryLabels));

export default async function NewsUpdatesPage({ searchParams }: NewsUpdatesPageProps) {
  const { category } = (await searchParams) ?? {};
  const news = await getNews();
  const selectedCategory = categoryValues.has(category ?? "")
    ? (category as NewsArticle["category"])
    : undefined;
  const filteredNews = selectedCategory
    ? news.filter((item) => item.category === selectedCategory)
    : news;

  return (
    <>
      <PageHero
        eyebrow={selectedCategory ? categoryLabels[selectedCategory] : "News & Updates"}
        title={
          selectedCategory
            ? `${categoryLabels[selectedCategory]} and public updates`
            : "Press releases, speeches, articles, and updates"
        }
        description="A consolidated media resource page, modernising the reference site's tabbed press and social stream sections."
      />
      <NewsSection news={filteredNews} />
    </>
  );
}
