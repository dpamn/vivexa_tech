import type { Metadata } from "next";

type ClassValue = string | false | null | undefined;

export function cn(...classes: ClassValue[]) {
  return classes.filter(Boolean).join(" ");
}

const siteName = "Vivexa Tech";
const baseDescription =
  "A modern, accessible political organization website for Vivexa Tech rebuilt with Next.js, TypeScript, Tailwind CSS, and Framer Motion.";

export function createMetadata(title: string, description = baseDescription): Metadata {
  const pageTitle = title === siteName ? siteName : `${title} | ${siteName}`;

  return {
    title: pageTitle,
    description,
    openGraph: {
      title: pageTitle,
      description,
      type: "website"
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description
    }
  };
}
