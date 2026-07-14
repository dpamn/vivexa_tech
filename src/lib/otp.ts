import { SignJWT, jwtVerify } from "jose";
import { phoneForMsg91 } from "@/lib/phone";
import type { OtpProvider } from "@/models/MobileVerification";

export const otpExpiryMs = 5 * 60 * 1000;
export const maxOtpAttempts = 3;

type OtpDelivery = {
  provider: OtpProvider;
  reference?: string;
};

const twilioChannels = new Set(["sms", "call", "whatsapp"]);

type MemberVerificationPayload = {
  purpose: "member-registration";
  phone: string;
  verificationId: string;
};

function getJwtSecret() {
  const secret = process.env.JWT_SECRET ?? process.env.NEXTAUTH_SECRET;
  if (!secret) {
    throw new Error("JWT_SECRET is not configured");
  }

  return new TextEncoder().encode(secret);
}

function hasMsg91Config() {
  return Boolean(process.env.MSG91_AUTH_KEY && process.env.MSG91_OTP_TEMPLATE_ID);
}
function hasTwilioConfig() {
  return Boolean(
    process.env.TWILIO_ACCOUNT_SID &&
      process.env.TWILIO_AUTH_TOKEN &&
      process.env.TWILIO_VERIFY_SERVICE_SID
  );
}

function getTwilioChannel() {
  const channel = (process.env.TWILIO_VERIFY_CHANNEL ?? "sms").toLowerCase();
  return twilioChannels.has(channel) ? channel : "sms";
}

function getTwilioVerifyServiceSid() {
  const serviceSid = process.env.TWILIO_VERIFY_SERVICE_SID ?? "";
  if (!serviceSid.startsWith("VA")) {
    throw new Error("TWILIO_VERIFY_SERVICE_SID must be a Twilio Verify Service SID that starts with VA");
  }

  return serviceSid;
}

async function parseProviderResponse(response: Response) {
  const text = await response.text();
  try {
    return text ? (JSON.parse(text) as Record<string, unknown>) : {};
  } catch {
    return { message: text };
  }
}

function isMsg91Success(data: Record<string, unknown>) {
  return data.type === "success" || data.status === "success" || data.message === "OTP verified success";
}

async function sendMsg91Otp(phone: string): Promise<OtpDelivery> {
  const params = new URLSearchParams({
    authkey: process.env.MSG91_AUTH_KEY ?? "",
    template_id: process.env.MSG91_OTP_TEMPLATE_ID ?? "",
    mobile: phoneForMsg91(phone),
    otp_expiry: "5"
  });
  const response = await fetch(`https://control.msg91.com/api/v5/otp?${params.toString()}`, {
    method: "POST",
    headers: {
      authkey: process.env.MSG91_AUTH_KEY ?? "",
      "content-type": "application/json"
    },
    body: "{}"
  });
  const data = await parseProviderResponse(response);

  if (!response.ok || !isMsg91Success(data)) {
    throw new Error(String(data.message ?? "MSG91 OTP send failed"));
  }

  return { provider: "msg91", reference: String(data.request_id ?? "") || undefined };
}

async function verifyMsg91Otp(phone: string, otp: string) {
  const params = new URLSearchParams({
    authkey: process.env.MSG91_AUTH_KEY ?? "",
    mobile: phoneForMsg91(phone),
    otp
  });
  const response = await fetch(`https://control.msg91.com/api/v5/otp/verify?${params.toString()}`, {
    method: "GET",
    headers: { authkey: process.env.MSG91_AUTH_KEY ?? "" }
  });
  const data = await parseProviderResponse(response);
  return response.ok && isMsg91Success(data);
}

function twilioAuthHeader() {
  const token = Buffer.from(
    `${process.env.TWILIO_ACCOUNT_SID}:${process.env.TWILIO_AUTH_TOKEN}`
  ).toString("base64");
  return `Basic ${token}`;
}

async function sendTwilioOtp(phone: string): Promise<OtpDelivery> {
  const response = await fetch(
    `https://verify.twilio.com/v2/Services/${getTwilioVerifyServiceSid()}/Verifications`,
    {
      method: "POST",
      headers: {
        authorization: twilioAuthHeader(),
        "content-type": "application/x-www-form-urlencoded"
      },
      body: new URLSearchParams({ To: phone, Channel: getTwilioChannel() })
    }
  );
  const data = await parseProviderResponse(response);

  if (!response.ok) {
    throw new Error(String(data.message ?? "Twilio OTP send failed"));
  }

  return { provider: "twilio", reference: String(data.sid ?? "") || undefined };
}

async function verifyTwilioOtp(phone: string, otp: string) {
  const response = await fetch(
    `https://verify.twilio.com/v2/Services/${getTwilioVerifyServiceSid()}/VerificationCheck`,
    {
      method: "POST",
      headers: {
        authorization: twilioAuthHeader(),
        "content-type": "application/x-www-form-urlencoded"
      },
      body: new URLSearchParams({ To: phone, Code: otp })
    }
  );
  const data = await parseProviderResponse(response);
  return response.ok && data.status === "approved";
}

export async function sendOtp(phone: string): Promise<OtpDelivery> {
  if (hasMsg91Config()) {
    try {
      return await sendMsg91Otp(phone);
    } catch (error) {
      if (!hasTwilioConfig()) {
        throw error;
      }
    }
  }

  if (hasTwilioConfig()) {
    return sendTwilioOtp(phone);
  }

  throw new Error("Configure MSG91 OTP credentials or Twilio Verify credentials");
}

export async function verifyOtp(provider: OtpProvider, phone: string, otp: string) {
  if (provider === "msg91") {
    return verifyMsg91Otp(phone, otp);
  }

  return verifyTwilioOtp(phone, otp);
}

export async function signMemberVerificationToken(payload: MemberVerificationPayload) {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("10m")
    .sign(getJwtSecret());
}

export async function verifyMemberVerificationToken(token: string) {
  const { payload } = await jwtVerify(token, getJwtSecret());

  if (payload.purpose !== "member-registration") {
    throw new Error("Invalid verification token");
  }

  return payload as MemberVerificationPayload;
}
