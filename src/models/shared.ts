import { Schema } from "mongoose";

export const ImageAssetSchema = new Schema(
  {
    url: { type: String, required: true },
    secureUrl: String,
    publicId: String,
    width: Number,
    height: Number,
    format: String,
    alt: String
  },
  { _id: false }
);
