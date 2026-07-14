import mongoose, { Schema, type Model } from "mongoose";
import { ImageAssetSchema } from "@/models/shared";

export type HeroBannerDocument = {
  heading: string;
  subheading: string;
  buttonText: string;
  buttonHref: string;
  image: unknown;
  mobileImage?: unknown;
  isActive: boolean;
  sortOrder: number;
};

const HeroBannerSchema = new Schema<HeroBannerDocument>(
  {
    heading: { type: String, required: true },
    subheading: { type: String, required: true },
    buttonText: { type: String, required: true },
    buttonHref: { type: String, required: true },
    image: { type: ImageAssetSchema, required: true },
    mobileImage: ImageAssetSchema,
    isActive: { type: Boolean, default: true, index: true },
    sortOrder: { type: Number, default: 0, index: true }
  },
  { timestamps: true }
);

export const HeroBanner =
  (mongoose.models.HeroBanner as Model<HeroBannerDocument>) ||
  mongoose.model<HeroBannerDocument>("HeroBanner", HeroBannerSchema);
