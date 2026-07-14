import mongoose, { Schema, type Model } from "mongoose";
import { ImageAssetSchema } from "@/models/shared";

export type GalleryDocument = {
  title: string;
  caption: string;
  category: string;
  image: unknown;
  sortOrder: number;
  isPublished: boolean;
};

const GallerySchema = new Schema<GalleryDocument>(
  {
    title: { type: String, required: true, index: "text" },
    caption: { type: String, default: "" },
    category: { type: String, required: true, index: true },
    image: { type: ImageAssetSchema, required: true },
    sortOrder: { type: Number, default: 0, index: true },
    isPublished: { type: Boolean, default: true, index: true }
  },
  { timestamps: true }
);

export const Gallery =
  (mongoose.models.Gallery as Model<GalleryDocument>) ||
  mongoose.model<GalleryDocument>("Gallery", GallerySchema);
