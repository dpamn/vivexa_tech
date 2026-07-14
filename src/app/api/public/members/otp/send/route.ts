import { z } from "zod";
import { connectDb } from "@/lib/db";
import { fail, handleApiError, ok } from "@/lib/api-response";
import { otpExpiryMs, sendOtp } from "@/lib/otp";
import { normalizePhone } from "@/lib/phone";
import { Member, MobileVerification } from "@/models";

const sendOtpSchema = z.object({
  phone: z.string().min(7)
});

export async function POST(request: Request) {
  try {
    await connectDb();
    const { phone: rawPhone } = sendOtpSchema.parse(await request.json());
    const phone = normalizePhone(rawPhone);

    if (!phone) {
      return fail("Enter a valid mobile number", 422);
    }

    // const existingMember = await Member.exists({ phone });
    // if (existingMember) {
    //   return fail("A member is already registered with this mobile number", 409);
    // }

    const delivery = await sendOtp(phone);
    const expiresAt = new Date(Date.now() + otpExpiryMs);
    const verification = await MobileVerification.create({
      phone,
      provider: delivery.provider,
      providerReference: delivery.reference,
      status: "pending",
      attempts: 0,
      expiresAt
    });

    return ok({
      phone,
      expiresAt: expiresAt.toISOString(),
      verificationId: String(verification._id)
    });
  } catch (error) {
    if (error instanceof Error && error.message.includes("MONGODB_URI")) {
      return fail("OTP verification requires MongoDB configuration", 503);
    }
    return handleApiError(error);
  }
}
