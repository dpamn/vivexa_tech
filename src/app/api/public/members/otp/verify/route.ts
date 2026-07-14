import { z } from "zod";
import { connectDb } from "@/lib/db";
import { fail, handleApiError, ok } from "@/lib/api-response";
import { maxOtpAttempts, signMemberVerificationToken, verifyOtp } from "@/lib/otp";
import { normalizePhone } from "@/lib/phone";
import { MobileVerification } from "@/models";

const verifyOtpSchema = z.object({
  phone: z.string().min(7),
  otp: z.string().min(4).max(10)
});

export async function POST(request: Request) {
  try {
    await connectDb();
    const { phone: rawPhone, otp } = verifyOtpSchema.parse(await request.json());
    const phone = normalizePhone(rawPhone);

    if (!phone) {
      return fail("Enter a valid mobile number", 422);
    }

    const verification = await MobileVerification.findOne({ phone, status: "pending" }).sort({
      createdAt: -1
    });

    if (!verification) {
      return fail("No pending OTP verification found for this mobile number", 404);
    }

    if (verification.expiresAt.getTime() < Date.now()) {
      verification.status = "expired";
      verification.failureReason = "OTP expired";
      await verification.save();
      return fail("OTP expired. Please request a new OTP.", 410);
    }

    if (verification.attempts >= maxOtpAttempts) {
      verification.status = "failed";
      verification.failureReason = "Maximum verification attempts reached";
      await verification.save();
      return fail("Maximum verification attempts reached. Please request a new OTP.", 429);
    }

    const verified = await verifyOtp(verification.provider, phone, otp);
    if (!verified) {
      verification.attempts += 1;
      if (verification.attempts >= maxOtpAttempts) {
        verification.status = "failed";
        verification.failureReason = "Maximum verification attempts reached";
      }
      await verification.save();

      return fail("Invalid OTP", 400, {
        attemptsRemaining: Math.max(0, maxOtpAttempts - verification.attempts)
      });
    }

    verification.status = "verified";
    verification.verifiedAt = new Date();
    await verification.save();

    const verificationToken = await signMemberVerificationToken({
      purpose: "member-registration",
      phone,
      verificationId: String(verification._id)
    });

    return ok({
      phone,
      verificationToken,
      verifiedAt: verification.verifiedAt.toISOString()
    });
  } catch (error) {
    if (error instanceof Error && error.message.includes("MONGODB_URI")) {
      return fail("OTP verification requires MongoDB configuration", 503);
    }
    return handleApiError(error);
  }
}
