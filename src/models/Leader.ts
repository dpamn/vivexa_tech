import mongoose, { Schema, type Model } from "mongoose";
import { ImageAssetSchema } from "@/models/shared";

export type LeaderDocument = {
  name: string;
  designation: string;
  biography: string;
  photo: unknown;
  category: "president" | "founder" | "national" | "state" | "office-bearer";
  sortOrder: number;
  isActive: boolean;
};

const LeaderSchema = new Schema<LeaderDocument>(
  {
    name: { type: String, required: true, index: "text" },
    designation: { type: String, required: true },
    biography: { type: String, required: true },
    photo: { type: ImageAssetSchema, required: true },
    category: {
      type: String,
      enum: ["president", "founder", "national", "state", "office-bearer"],
      required: true,
      index: true
    },
    sortOrder: { type: Number, default: 0, index: true },
    isActive: { type: Boolean, default: true, index: true }
  },
  { timestamps: true }
);

export const Leader =
  (mongoose.models.Leader as Model<LeaderDocument>) ||
  mongoose.model<LeaderDocument>("Leader", LeaderSchema);
