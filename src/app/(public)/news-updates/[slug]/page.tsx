import Image from "next/image";
import { notFound } from "next/navigation";
import { CalendarDays } from "lucide-react";
import { createMetadata } from "@/lib/utils";
import { getNewsBySlug } from "@/services/public-content";

type NewsDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: NewsDetailPageProps) {
  const { slug } = await params;
  const article = await getNewsBySlug(slug);
  return createMetadata(article?.seoTitle ?? article?.title ?? "News", article?.seoDescription ?? article?.excerpt);
}

export default async function NewsDetailPage({ params }: NewsDetailPageProps) {
  const { slug } = await params;
  const article = await getNewsBySlug(slug);

  if (!article) {
    notFound();
  }

  return (
    <article className="bg-white pb-20 pt-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="relative aspect-[16/9] overflow-hidden rounded-md bg-slate-200">
          <Image
            src={article.featuredImage.url}
            alt={article.featuredImage.alt ?? article.title}
            fill
            priority
            sizes="(min-width: 1024px) 768px, 100vw"
            className="object-cover"
          />
        </div>
        <div className="mt-8">
          <p className="inline-flex rounded-md bg-orange-100 px-3 py-1 text-sm font-bold uppercase text-orange-700">
            {article.category.replace("-", " ")}
          </p>
          <h1 className="mt-4 text-4xl font-black tracking-normal text-slate-950">
            {article.title}
          </h1>
          <p className="mt-5 flex items-center gap-2 text-sm font-semibold text-slate-600">
            <CalendarDays size={16} aria-hidden="true" />
            {new Date(article.publishDate).toLocaleDateString("en-IN", {
              day: "numeric",
              month: "long",
              year: "numeric"
            })}
          </p>
          <p className="mt-6 text-xl leading-8 text-slate-700">{article.excerpt}</p>
          <div className="mt-8 whitespace-pre-line text-base leading-8 text-slate-700">
            {article.content}
          </div>
        </div>
      </div>
    </article>
  );
}
