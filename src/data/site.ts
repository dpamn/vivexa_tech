import { Camera, MessageCircle, Send, Share2, Video } from "lucide-react";
import type { NavItem, PageInfo, SocialLink } from "@/types";

export const siteInfo = {
  name: "Vivexa Tech",
  shortName: "Vivexa Tech",
  tagline: "Nation First. Organisation Always.",
  address: "6-A, Pandit Deen Dayal Upadhyaya Marg, New Delhi-110002, India",
  email: "connect@vivexa-tech.org",
  phone: "+91 11 2350 0000"
};

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  { label: "Leadership", href: "/leadership" },
  { label: "Vision & Mission", href: "/vision-mission" },
  {
    label: "News & Updates",
    href: "/news-updates",
    children: [
      { label: "Press Releases", href: "/news-updates?category=press-release" },
      { label: "Speeches", href: "/news-updates?category=speech" },
      { label: "Articles", href: "/news-updates?category=article" }
    ]
  },
  { label: "Events", href: "/events" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" }
];

export const actionNav: NavItem[] = [
  { label: "Join", href: "/join-party", featured: true },
  { label: "Donate", href: "/donate", featured: true },
  { label: "Admin", href: "/admin", featured: true }
];

export const footerGroups = [
  {
    title: "The Party",
    links: [
      { label: "About Us", href: "/about-us" },
      { label: "Our Philosophy", href: "/vision-mission" },
      { label: "History", href: "/about-us#journey" },
      { label: "Constitution", href: "/vision-mission#principles" }
    ]
  },
  {
    title: "Leadership",
    links: [
      { label: "National Leadership", href: "/leadership" },
      { label: "Founders", href: "/leadership#founders" },
      { label: "Party Presidents", href: "/leadership#presidents" },
      { label: "Organisation & Offices", href: "/contact#offices" }
    ]
  },
  {
    title: "Media",
    links: [
      { label: "News & Updates", href: "/news-updates" },
      { label: "Photo Gallery", href: "/gallery" },
      { label: "Video Gallery", href: "/gallery#videos" },
      { label: "Contact Media Desk", href: "/contact" }
    ]
  },
  {
    title: "Engage",
    links: [
      { label: "Join Vivexa Tech", href: "/join-party" },
      { label: "Volunteer", href: "/join-party" },
      { label: "Organisation Offices", href: "/contact#offices" },
      { label: "Newsletter", href: "/contact#newsletter" }
    ]
  }
];

export const socialLinks: SocialLink[] = [
  { label: "Facebook", href: "https://www.facebook.com/vivexa-tech", icon: Share2 },
  { label: "X", href: "https://twitter.com/vivexa_tech", icon: MessageCircle },
  { label: "YouTube", href: "https://www.youtube.com/@vivexa-tech", icon: Video },
  { label: "Instagram", href: "https://www.instagram.com/vivexa_tech", icon: Camera },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/vivexa-tech", icon: Send }
];

export const pages: Record<string, PageInfo> = {
  home: {
    title: siteInfo.name,
    href: "/",
    description:
      "Official political organization homepage with leadership, journey, updates, gallery, and citizen participation."
  },
  about: {
    title: "About Us",
    href: "/about-us",
    description:
      "Learn about the party's history, organization, public work, and national presence."
  },
  leadership: {
    title: "Leadership",
    href: "/leadership",
    description:
      "Meet the national leadership, founders, office bearers, and organization structure."
  },
  vision: {
    title: "Vision & Mission",
    href: "/vision-mission",
    description:
      "Explore the guiding principles, mission priorities, and public service vision."
  },
  news: {
    title: "News & Updates",
    href: "/news-updates",
    description:
      "Read the latest press releases, speeches, articles, and organizational updates."
  },
  gallery: {
    title: "Gallery",
    href: "/gallery",
    description:
      "Browse campaign moments, public meetings, outreach programmes, and event highlights."
  },
  events: {
    title: "Events",
    href: "/events",
    description:
      "Upcoming public programmes, volunteer meetings, outreach events, and organisational activities."
  },
  join: {
    title: "Join Party",
    href: "/join-party",
    description:
      "Become a member or volunteer and connect with local public service programmes."
  },
  donate: {
    title: "Donate",
    href: "/donate",
    description:
      "Support party programmes and connect with the contribution support team."
  },
  contact: {
    title: "Contact",
    href: "/contact",
    description:
      "Contact the central office, media desk, membership team, or volunteer support."
  }
};
