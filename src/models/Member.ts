import mongoose, { Schema, type Model } from "mongoose";

export type MemberDocument = {
  name: string;
  email: string;
  phone: string;
  address?: string;
  state?: string;
  district?: string;
  assembly?: string;
  profession?: string;
  message?: string;
  status: "new" | "reviewed" | "approved" | "rejected";
  mobileVerified: boolean;
  mobileVerifiedAt: Date;
  mobileVerificationId: string;
};

const MemberSchema = new Schema<MemberDocument>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, lowercase: true, index: true },
    phone: { type: String, required: true, unique: true, index: true },
    address: String,
    state: { type: String, index: true },
    district: { type: String, index: true },
    assembly: String,
    profession: String,
    message: String,
    status: {
      type: String,
      enum: ["new", "reviewed", "approved", "rejected"],
      default: "new",
      index: true
    },
    mobileVerified: {
      type: Boolean,
      required: true,
      default: false,
      index: true,
      validate: {
        validator: (value: boolean) => value === true,
        message: "Mobile number must be verified before membership registration"
      }
    },
    mobileVerifiedAt: { type: Date, required: true },
    mobileVerificationId: { type: String, required: true, index: true }
  },
  { timestamps: true }
);

MemberSchema.index({
  name: "text",
  email: "text",
  phone: "text",
  state: "text",
  district: "text"
});

export const Member =
  (mongoose.models.Member as Model<MemberDocument>) ||
  mongoose.model<MemberDocument>("Member", MemberSchema);
