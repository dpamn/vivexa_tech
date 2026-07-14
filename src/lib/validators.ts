import { z } from "zod";
import { slugify } from "@/lib/slug";

const imageAssetSchema = z
  .object({
    url: z.string().url(),
    secureUrl: z.string().url().optional(),
    publicId: z.string().optional(),
    width: z.number().optional(),
    height: z.number().optional(),
    format: z.string().optional(),
    alt: z.string().optional()
  })
  .or(z.string().url().transform((url) => ({ url })));

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8)
});

export const heroBannerSchema = z.object({
  heading: z.string().min(2),
  subheading: z.string().min(2),
  buttonText: z.string().min(1),
  buttonHref: z.string().min(1),
  image: imageAssetSchema,
  mobileImage: imageAssetSchema.optional(),
  isActive: z.coerce.boolean().default(true),
  sortOrder: z.coerce.number().default(0)
});

export const leaderSchema = z.object({
  name: z.string().min(2),
  designation: z.string().min(2),
  biography: z.string().min(10),
  photo: imageAssetSchema,
  category: z.enum(["president", "founder", "national", "state", "office-bearer"]),
  sortOrder: z.coerce.number().default(0),
  isActive: z.coerce.boolean().default(true)
});

export const gallerySchema = z.object({
  title: z.string().min(2),
  caption: z.string().default(""),
  category: z.string().min(2),
  image: imageAssetSchema,
  sortOrder: z.coerce.number().default(0),
  isPublished: z.coerce.boolean().default(true)
});

export const newsSchema = z.object({
  title: z.string().min(2),
  slug: z.string().optional(),
  excerpt: z.string().min(5),
  content: z.string().min(10),
  category: z.enum(["press-release", "speech", "article", "update"]),
  featuredImage: imageAssetSchema,
  publishDate: z.string().min(1),
  isPublished: z.coerce.boolean().default(true),
  seoTitle: z.string().optional(),
  seoDescription: z.string().optional()
}).transform((value) => ({
  ...value,
  slug: value.slug?.trim() || slugify(value.title)
}));

export const eventSchema = z.object({
  title: z.string().min(2),
  slug: z.string().optional(),
  description: z.string().min(10),
  banner: imageAssetSchema,
  location: z.string().min(2),
  eventDate: z.string().min(1),
  isPublished: z.coerce.boolean().default(true),
  seoTitle: z.string().optional(),
  seoDescription: z.string().optional()
}).transform((value) => ({
  ...value,
  slug: value.slug?.trim() || slugify(value.title)
}));

export const memberSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(7),
  address: z.string().optional(),
  state: z.string().optional(),
  district: z.string().optional(),
  assembly: z.string().optional(),
  profession: z.string().optional(),
  message: z.string().optional(),
  status: z.enum(["new", "reviewed", "approved", "rejected"]).default("new"),
  mobileVerified: z.coerce.boolean().default(true),
  mobileVerifiedAt: z.string().optional(),
  mobileVerificationId: z.string().optional()
});

export const memberRegistrationSchema = memberSchema
  .omit({
    status: true,
    mobileVerified: true,
    mobileVerifiedAt: true,
    mobileVerificationId: true
  })
  .extend({
    verificationToken: z.string().min(20)
  });

export const contactSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional(),
  subject: z.string().min(2),
  message: z.string().min(10),
  isRead: z.coerce.boolean().default(false)
});

export const settingsSchema = z.object({
  partyName: z.string().min(2),
  logo: imageAssetSchema.optional(),
  email: z.string().email(),
  phone: z.string().min(7),
  address: z.string().min(5),
  socialLinks: z.array(z.object({ label: z.string(), href: z.string() })).default([]),
  footerContent: z.string().min(5),
  presidentMessage: z.object({
    title: z.string().min(2),
    message: z.string().min(10),
    leaderName: z.string().min(2),
    designation: z.string().min(2),
    image: imageAssetSchema.optional()
  }),
  vision: z.string().min(10),
  mission: z.string().min(10),
  seoDefaults: z.object({
    title: z.string().min(2),
    description: z.string().min(10)
  })
});

export const resourceSchemas = {
  "hero-banners": heroBannerSchema,
  leaders: leaderSchema,
  gallery: gallerySchema,
  news: newsSchema,
  events: eventSchema,
  members: memberSchema,
  contacts: contactSchema,
  settings: settingsSchema
};
