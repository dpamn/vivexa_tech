import mongoose, { Schema, type Model, type Types } from "mongoose";

export type OtpProvider = "msg91" | "twilio";
export type MobileVerificationStatus = "pending" | "verified" | "failed" | "expired";

export type MobileVerificationDocument = {
  _id: Types.ObjectId;
  phone: string;
  provider: OtpProvider;
  providerReference?: string;
  status: MobileVerificationStatus;
  attempts: number;
  expiresAt: Date;
  verifiedAt?: Date;
  failureReason?: string;
  createdAt?: Date;
  updatedAt?: Date;
};

const MobileVerificationSchema = new Schema<MobileVerificationDocument>(
  {
    phone: { type: String, required: true, index: true },
    provider: { type: String, enum: ["msg91", "twilio"], required: true },
    providerReference: String,
    status: {
      type: String,
      enum: ["pending", "verified", "failed", "expired"],
      default: "pending",
      index: true
    },
    attempts: { type: Number, default: 0 },
    expiresAt: { type: Date, required: true, index: true },
    verifiedAt: Date,
    failureReason: String
  },
  { timestamps: true }
);

MobileVerificationSchema.index({ phone: "text" });
MobileVerificationSchema.index({ phone: 1, status: 1, createdAt: -1 });

export const MobileVerification =
  (mongoose.models.MobileVerification as Model<MobileVerificationDocument>) ||
  mongoose.model<MobileVerificationDocument>("MobileVerification", MobileVerificationSchema);
