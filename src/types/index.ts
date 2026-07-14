import type { LucideIcon } from "lucide-react";

export type NavItem = {
  label: string;
  href: string;
  children?: NavItem[];
  featured?: boolean;
};

export type SocialLink = {
  label: string;
  href: string;
  icon: LucideIcon;
};

export type PageInfo = {
  title: string;
  description: string;
  href: string;
  image?: string;
};

export type Leader = {
  name: string;
  role: string;
  tenure?: string;
  summary: string;
  image: string;
};

export type NewsItem = {
  title: string;
  category: "Press Release" | "Speech" | "Article" | "Update";
  date: string;
  excerpt: string;
  image: string;
};

export type GalleryItem = {
  title: string;
  location: string;
  image: string;
};

export type StatItem = {
  label: string;
  value: string;
  detail: string;
};

export type TimelineItem = {
  year: string;
  title: string;
  description: string;
};
