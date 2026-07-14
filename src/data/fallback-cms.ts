import { galleryItems, heroSlides, leaders, newsItems } from "@/data/content";
import { siteInfo } from "@/data/site";
import type {
  EventItem,
  GalleryImage,
  HeroBanner,
  HomeContent,
  LeaderProfile,
  NewsArticle,
  SiteSettings
} from "@/types/cms";

const image = (url: string, alt = "") => ({ url, secureUrl: url, alt });

export const fallbackSettings: SiteSettings = {
  partyName: "Vivexa Tech",
  email: siteInfo.email,
  phone: siteInfo.phone,
  address: siteInfo.address,
  socialLinks: [
    { label: "Facebook", href: "https://www.facebook.com/vivexa-tech" },
    { label: "X", href: "https://twitter.com/vivexa_tech" },
    { label: "YouTube", href: "https://www.youtube.com/@vivexa-tech" },
    { label: "Instagram", href: "https://www.instagram.com/vivexa_tech" }
  ],
  footerContent:
    "A modern political organisation focused on service, participation, and accountable public work.",
  presidentMessage: {
    title: "Message from the Party President",
    message:
      "Our organisation exists to serve citizens with discipline, transparency, and local participation. Every worker and volunteer has a role in building stronger communities.",
    leaderName: "Vivexa Tech",
    designation: "Party President",
    image: image(
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80",
      "Party President"
    )
  },
  vision:
    "To build a confident, inclusive, and developed Bharat through citizen-first public service.",
  mission:
    "To organize dedicated volunteers, strengthen democratic participation, and deliver accountable community programmes.",
  seoDefaults: {
    title: "Vivexa Tech",
    description:
      "Official website for Vivexa Tech with leadership, news, events, gallery, membership, and public contact."
  }
};

export const fallbackHeroBanners: HeroBanner[] = heroSlides.map((slide, index) => ({
  heading: slide.title,
  subheading: slide.description,
  buttonText: index === 0 ? "Join Party" : "Latest Updates",
  buttonHref: index === 0 ? "/join-party" : "/news-updates",
  image: image(slide.image, slide.title),
  isActive: true,
  sortOrder: index
}));

export const fallbackLeaders: LeaderProfile[] = leaders.map((leader, index) => ({
  name: leader.name,
  designation: leader.role,
  biography: leader.summary,
  photo: image(leader.image, leader.name),
  category: index === 0 ? "founder" : index === 3 ? "president" : "national",
  sortOrder: index,
  isActive: true
}));

export const fallbackNews: NewsArticle[] = newsItems.map((item, index) => ({
  title: item.title,
  slug: item.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
  excerpt: item.excerpt,
  content: `${item.excerpt}\n\nThis CMS-ready article can be edited from the admin panel after MongoDB is configured.`,
  category:
    item.category === "Press Release"
      ? "press-release"
      : item.category === "Speech"
        ? "speech"
        : item.category === "Article"
          ? "article"
          : "update",
  featuredImage: image(item.image, item.title),
  publishDate: new Date(Date.now() - index * 86400000).toISOString(),
  isPublished: true
}));

export const fallbackEvents: EventItem[] = [
  {
    title: "District Volunteer Coordination Meeting",
    slug: "district-volunteer-coordination-meeting",
    description:
      "A public coordination session for booth-level volunteers, membership support teams, and local programme leads.",
    banner: image(
      "https://images.unsplash.com/photo-1515169067865-5387ec356754?auto=format&fit=crop&w=1200&q=80",
      "Volunteer meeting"
    ),
    location: "New Delhi",
    eventDate: new Date(Date.now() + 7 * 86400000).toISOString(),
    isPublished: true
  },
  {
    title: "Youth Connect Outreach",
    slug: "youth-connect-outreach",
    description:
      "A youth-focused outreach programme on civic participation, digital membership, and community service.",
    banner: image(
      "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=1200&q=80",
      "Youth outreach"
    ),
    location: "Lucknow",
    eventDate: new Date(Date.now() + 15 * 86400000).toISOString(),
    isPublished: true
  }
];

export const fallbackGallery: GalleryImage[] = galleryItems.map((item, index) => ({
  title: item.title,
  caption: item.location,
  category: "Programmes",
  image: image(item.image, item.title),
  sortOrder: index,
  isPublished: true
}));

export const fallbackHomeContent: HomeContent = {
  settings: fallbackSettings,
  heroBanners: fallbackHeroBanners,
  leaders: fallbackLeaders,
  news: fallbackNews,
  events: fallbackEvents,
  gallery: fallbackGallery
};
