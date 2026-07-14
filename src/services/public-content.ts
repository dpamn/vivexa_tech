import { cache } from "react";
import { connectDb, hasMongoUri } from "@/lib/db";
import { Event, Gallery, HeroBanner, Leader, News, Settings } from "@/models";
import {
  fallbackEvents,
  fallbackGallery,
  fallbackHeroBanners,
  fallbackHomeContent,
  fallbackLeaders,
  fallbackNews,
  fallbackSettings
} from "@/data/fallback-cms";
import type {
  EventItem,
  GalleryImage,
  HeroBanner as HeroBannerType,
  HomeContent,
  LeaderProfile,
  NewsArticle,
  SiteSettings
} from "@/types/cms";

function serialize<T>(value: unknown): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

async function withDb<T>(query: () => Promise<T>, fallback: T) {
  if (!hasMongoUri()) {
    return fallback;
  }

  try {
    await connectDb();
    return await query();
  } catch {
    return fallback;
  }
}

export const getSettings = cache(async (): Promise<SiteSettings> => {
  return withDb(async () => {
    const settings = await Settings.findOne().lean();
    return settings ? serialize<SiteSettings>(settings) : fallbackSettings;
  }, fallbackSettings);
});

export const getHeroBanners = cache(async (): Promise<HeroBannerType[]> => {
  return withDb(async () => {
    const items = await HeroBanner.find({ isActive: true }).sort({ sortOrder: 1 }).lean();
    return items.length ? serialize<HeroBannerType[]>(items) : fallbackHeroBanners;
  }, fallbackHeroBanners);
});

export const getLeaders = cache(async (): Promise<LeaderProfile[]> => {
  return withDb(async () => {
    const items = await Leader.find({ isActive: true }).sort({ sortOrder: 1 }).lean();
    return items.length ? serialize<LeaderProfile[]>(items) : fallbackLeaders;
  }, fallbackLeaders);
});

export const getNews = cache(async (limit?: number): Promise<NewsArticle[]> => {
  return withDb(async () => {
    let query = News.find({ isPublished: true }).sort({ publishDate: -1 }).lean();
    if (limit) {
      query = query.limit(limit);
    }
    const items = await query;
    return items.length ? serialize<NewsArticle[]>(items) : fallbackNews.slice(0, limit);
  }, limit ? fallbackNews.slice(0, limit) : fallbackNews);
});

export const getNewsBySlug = cache(async (slug: string): Promise<NewsArticle | null> => {
  const fallback = fallbackNews.find((item) => item.slug === slug) ?? null;
  return withDb(async () => {
    const item = await News.findOne({ slug, isPublished: true }).lean();
    return item ? serialize<NewsArticle>(item) : fallback;
  }, fallback);
});

export const getEvents = cache(async (limit?: number): Promise<EventItem[]> => {
  return withDb(async () => {
    let query = Event.find({ isPublished: true }).sort({ eventDate: 1 }).lean();
    if (limit) {
      query = query.limit(limit);
    }
    const items = await query;
    return items.length ? serialize<EventItem[]>(items) : fallbackEvents.slice(0, limit);
  }, limit ? fallbackEvents.slice(0, limit) : fallbackEvents);
});

export const getEventBySlug = cache(async (slug: string): Promise<EventItem | null> => {
  const fallback = fallbackEvents.find((item) => item.slug === slug) ?? null;
  return withDb(async () => {
    const item = await Event.findOne({ slug, isPublished: true }).lean();
    return item ? serialize<EventItem>(item) : fallback;
  }, fallback);
});

export const getGallery = cache(async (limit?: number): Promise<GalleryImage[]> => {
  return withDb(async () => {
    let query = Gallery.find({ isPublished: true }).sort({ sortOrder: 1 }).lean();
    if (limit) {
      query = query.limit(limit);
    }
    const items = await query;
    return items.length ? serialize<GalleryImage[]>(items) : fallbackGallery.slice(0, limit);
  }, limit ? fallbackGallery.slice(0, limit) : fallbackGallery);
});

export const getHomeContent = cache(async (): Promise<HomeContent> => {
  if (!hasMongoUri()) {
    return fallbackHomeContent;
  }

  const [settings, heroBanners, leaders, news, events, gallery] = await Promise.all([
    getSettings(),
    getHeroBanners(),
    getLeaders(),
    getNews(4),
    getEvents(3),
    getGallery(6)
  ]);

  return { settings, heroBanners, leaders, news, events, gallery };
});
