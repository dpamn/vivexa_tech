import mongoose, { Schema, type Model } from "mongoose";

export type ContactDocument = {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  isRead: boolean;
};

const ContactSchema = new Schema<ContactDocument>(
  {
    name: { type: String, required: true, index: "text" },
    email: { type: String, required: true, lowercase: true, index: true },
    phone: String,
    subject: { type: String, required: true },
    message: { type: String, required: true },
    isRead: { type: Boolean, default: false, index: true }
  },
  { timestamps: true }
);

export const Contact =
  (mongoose.models.Contact as Model<ContactDocument>) ||
  mongoose.model<ContactDocument>("Contact", ContactSchema);
