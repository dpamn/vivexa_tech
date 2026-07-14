import mongoose, { Schema, type Model } from "mongoose";
import { ImageAssetSchema } from "@/models/shared";

export type SettingsDocument = {
  partyName: string;
  logo?: unknown;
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
    image?: unknown;
  };
  vision: string;
  mission: string;
  seoDefaults: {
    title: string;
    description: string;
  };
};

const SettingsSchema = new Schema<SettingsDocument>(
  {
    partyName: { type: String, required: true },
    logo: ImageAssetSchema,
    email: { type: String, required: true },
    phone: { type: String, required: true },
    address: { type: String, required: true },
    socialLinks: [
      {
        label: String,
        href: String
      }
    ],
    footerContent: { type: String, required: true },
    presidentMessage: {
      title: { type: String, required: true },
      message: { type: String, required: true },
      leaderName: { type: String, required: true },
      designation: { type: String, required: true },
      image: ImageAssetSchema
    },
    vision: { type: String, required: true },
    mission: { type: String, required: true },
    seoDefaults: {
      title: { type: String, required: true },
      description: { type: String, required: true }
    }
  },
  { timestamps: true }
);

export const Settings =
  (mongoose.models.Settings as Model<SettingsDocument>) ||
  mongoose.model<SettingsDocument>("Settings", SettingsSchema);
