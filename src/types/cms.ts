export type ImageAsset = {
  url: string;
  secureUrl?: string;
  publicId?: string;
  width?: number;
  height?: number;
  format?: string;
  alt?: string;
};

export type HeroBanner = {
  _id?: string;
  heading: string;
  subheading: string;
  buttonText: string;
  buttonHref: string;
  image: ImageAsset;
  mobileImage?: ImageAsset;
  isActive: boolean;
  sortOrder: number;
};

export type LeaderProfile = {
  _id?: string;
  name: string;
  designation: string;
  biography: string;
  photo: ImageAsset;
  category: "president" | "founder" | "national" | "state" | "office-bearer";
  sortOrder: number;
  isActive: boolean;
};

export type GalleryImage = {
  _id?: string;
  title: string;
  caption: string;
  category: string;
  image: ImageAsset;
  sortOrder: number;
  isPublished: boolean;
};

export type NewsArticle = {
  _id?: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: "press-release" | "speech" | "article" | "update";
  featuredImage: ImageAsset;
  publishDate: string;
  isPublished: boolean;
  seoTitle?: string;
  seoDescription?: string;
};

export type EventItem = {
  _id?: string;
  title: string;
  slug: string;
  description: string;
  banner: ImageAsset;
  location: string;
  eventDate: string;
  isPublished: boolean;
  seoTitle?: string;
  seoDescription?: string;
};

export type Member = {
  _id?: string;
  name: string;
  email: string;
  phone: string;
  address?: string;
  state?: string;
  district?: string;
  assembly?: string;
  profession?: string;
  message?: string;
  status: "new" | "reviewed" | "approved" | "rejected";
  mobileVerified: boolean;
  mobileVerifiedAt: string;
  mobileVerificationId: string;
  createdAt?: string;
};

export type ContactQuery = {
  _id?: string;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  isRead: boolean;
  createdAt?: string;
};

export type SiteSettings = {
  _id?: string;
  partyName: string;
  logo?: ImageAsset;
  email: string;
  phone: string;
  address: string;
  socialLinks: Array<{ label: string; href: string }>;
  footerContent: string;
  presidentMessage: {
    title: string;
    message: string;
    leaderName: string;
    designation: string;
    image?: ImageAsset;
  };
  vision: string;
  mission: string;
  seoDefaults: {
    title: string;
    description: string;
  };
};

export type DashboardStats = {
  totalMembers: number;
  totalNews: number;
  totalEvents: number;
  totalGalleryImages: number;
  recentRegistrations: Member[];
};

export type HomeContent = {
  settings: SiteSettings;
  heroBanners: HeroBanner[];
  leaders: LeaderProfile[];
  news: NewsArticle[];
  events: EventItem[];
  gallery: GalleryImage[];
};
