import mongoose, { Schema, type Model } from "mongoose";
import { ImageAssetSchema } from "@/models/shared";

export type EventDocument = {
  title: string;
  slug: string;
  description: string;
  banner: unknown;
  location: string;
  eventDate: Date;
  isPublished: boolean;
  seoTitle?: string;
  seoDescription?: string;
};

const EventSchema = new Schema<EventDocument>(
  {
    title: { type: String, required: true, index: "text" },
    slug: { type: String, required: true, unique: true, index: true },
    description: { type: String, required: true },
    banner: { type: ImageAssetSchema, required: true },
    location: { type: String, required: true },
    eventDate: { type: Date, required: true, index: true },
    isPublished: { type: Boolean, default: true, index: true },
    seoTitle: String,
    seoDescription: String
  },
  { timestamps: true }
);

export const Event =
  (mongoose.models.Event as Model<EventDocument>) ||
  mongoose.model<EventDocument>("Event", EventSchema);
