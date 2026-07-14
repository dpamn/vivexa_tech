import { connectDb } from "@/lib/db";
import { fail, handleApiError, ok } from "@/lib/api-response";
import { memberRegistrationSchema } from "@/lib/validators";
import { verifyMemberVerificationToken } from "@/lib/otp";
import { normalizePhone } from "@/lib/phone";
import { Member, MobileVerification } from "@/models";

function isDuplicateKeyError(error: unknown) {
  return typeof error === "object" && error !== null && "code" in error && error.code === 11000;
}

export async function POST(request: Request) {
  try {
    await connectDb();
    const payload = memberRegistrationSchema.parse(await request.json());
    const phone = normalizePhone(payload.phone);
    const existingMember = await Member.exists({ phone });

    // if (existingMember) {
    //   return fail("A member is already registered with this mobile number", 409);
    // }

    const verifiedPayload = await verifyMemberVerificationToken(payload.verificationToken);
    if (verifiedPayload.phone !== phone) {
      return fail("Mobile verification does not match this registration", 403);
    }

    const verification = await MobileVerification.findOne({
      _id: verifiedPayload.verificationId,
      phone,
      status: "verified"
    }).lean();

    if (!verification?.verifiedAt) {
      return fail("Mobile number must be verified before registration", 403);
    }

    const { verificationToken: _verificationToken, ...memberPayload } = payload;
    const member = await Member.create({
      ...memberPayload,
      phone,
      status: "new",
      mobileVerified: true,
      mobileVerifiedAt: verification.verifiedAt,
      mobileVerificationId: String(verification._id)
    });
    return ok(member, { status: 201 });
  } catch (error) {
    if (isDuplicateKeyError(error)) {
      return fail("A member is already registered with this mobile number", 409);
    }
    if (error instanceof Error && error.message.includes("MONGODB_URI")) {
      return fail("Membership registration requires MongoDB configuration", 503);
    }
    return handleApiError(error);
  }
}
