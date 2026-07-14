import mongoose, { Schema, type Model } from "mongoose";
import { ImageAssetSchema } from "@/models/shared";

export type NewsDocument = {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: "press-release" | "speech" | "article" | "update";
  featuredImage: unknown;
  publishDate: Date;
  isPublished: boolean;
  seoTitle?: string;
  seoDescription?: string;
};

const NewsSchema = new Schema<NewsDocument>(
  {
    title: { type: String, required: true, index: "text" },
    slug: { type: String, required: true, unique: true, index: true },
    excerpt: { type: String, required: true },
    content: { type: String, required: true },
    category: {
      type: String,
      enum: ["press-release", "speech", "article", "update"],
      required: true,
      index: true
    },
    featuredImage: { type: ImageAssetSchema, required: true },
    publishDate: { type: Date, required: true, index: true },
    isPublished: { type: Boolean, default: true, index: true },
    seoTitle: String,
    seoDescription: String
  },
  { timestamps: true }
);

export const News =
  (mongoose.models.News as Model<NewsDocument>) ||
  mongoose.model<NewsDocument>("News", NewsSchema);
