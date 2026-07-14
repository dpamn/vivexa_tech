"use client";

import { useState } from "react";

type ContactFormProps = {
  mode?: "contact" | "join";
};

const inputClass =
  "h-11 rounded-md border border-slate-300 px-3 outline-none focus:ring-2 focus:ring-orange-500";
const labelClass = "grid gap-2 text-sm font-semibold text-slate-700";

export function ContactForm({ mode = "contact" }: ContactFormProps) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otpStatus, setOtpStatus] = useState<"idle" | "loading" | "verified" | "error">("idle");
  const [otpMessage, setOtpMessage] = useState("");
  const [verificationToken, setVerificationToken] = useState("");

  function updatePhone(value: string) {
    setPhone(value);
    setOtp("");
    setOtpSent(false);
    setOtpStatus("idle");
    setOtpMessage("");
    setVerificationToken("");
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;

    if (mode === "join" && !verificationToken) {
      setStatus("error");
      setMessage("Verify your mobile number before submitting membership.");
      return;
    }

    setStatus("loading");
    setMessage("");

    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());
    if (mode === "join") {
      payload.phone = phone;
      payload.verificationToken = verificationToken;
    }
    const endpoint = mode === "join" ? "/api/public/members" : "/api/public/contacts";

    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload)
    });
    const result = (await response.json()) as { ok: boolean; message?: string };

    if (response.ok && result.ok) {
      form.reset();
      setStatus("success");
      setMessage(mode === "join" ? "Membership request submitted." : "Enquiry submitted.");
      setPhone("");
      setOtp("");
      setOtpSent(false);
      setOtpStatus("idle");
      setOtpMessage("");
      setVerificationToken("");
      return;
    }

    setStatus("error");
    setMessage(result.message ?? "Unable to submit right now.");
  }

  async function sendOtp() {
    setOtpStatus("loading");
    setOtpMessage("");
    setVerificationToken("");

    const response = await fetch("/api/public/members/otp/send", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ phone })
    });
    const result = (await response.json()) as { ok: boolean; message?: string; data?: { phone: string } };

    if (response.ok && result.ok) {
      setPhone(result.data?.phone ?? phone);
      setOtpSent(true);
      setOtpStatus("idle");
      setOtpMessage("OTP sent. It expires in 5 minutes.");
      return;
    }

    setOtpStatus("error");
    setOtpMessage(result.message ?? "Unable to send OTP.");
  }

  async function verifyOtp() {
    setOtpStatus("loading");
    setOtpMessage("");

    const response = await fetch("/api/public/members/otp/verify", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ phone, otp })
    });
    const result = (await response.json()) as {
      ok: boolean;
      message?: string;
      data?: { verificationToken: string; phone: string };
      details?: { attemptsRemaining?: number };
    };

    if (response.ok && result.ok && result.data?.verificationToken) {
      setPhone(result.data.phone);
      setVerificationToken(result.data.verificationToken);
      setOtpStatus("verified");
      setOtpMessage("Mobile number verified.");
      return;
    }

    setOtpStatus("error");
    setOtpMessage(
      result.details?.attemptsRemaining !== undefined
        ? `${result.message ?? "Invalid OTP"} Attempts remaining: ${result.details.attemptsRemaining}.`
        : result.message ?? "Unable to verify OTP."
    );
  }

  return (
    <form className="grid gap-4" aria-label={mode === "join" ? "Join party form" : "Contact form"} onSubmit={onSubmit}>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className={labelClass}>
          Name
          <input className={inputClass} name="name" type="text" required />
        </label>
        <label className={labelClass}>
          Email
          <input className={inputClass} name="email" type="email" required />
        </label>
      </div>
      <label className={labelClass}>
        Phone
        <input
          className={inputClass}
          name="phone"
          type="tel"
          required={mode === "join"}
          value={mode === "join" ? phone : undefined}
          onChange={mode === "join" ? (event) => updatePhone(event.target.value) : undefined}
          readOnly={mode === "join" && otpStatus === "verified"}
        />
      </label>
      {mode === "join" ? (
        <div className="rounded-md border border-slate-200 bg-slate-50 p-4">
          <div className="grid gap-3 sm:grid-cols-[1fr_auto] sm:items-end">
            <label className={labelClass}>
              OTP
              <input
                className={inputClass}
                name="otp"
                type="text"
                inputMode="numeric"
                value={otp}
                onChange={(event) => setOtp(event.target.value)}
                disabled={!otpSent || otpStatus === "verified"}
              />
            </label>
            <div className="grid gap-2 sm:grid-cols-2">
              <button
                className="h-11 rounded-md border border-orange-600 px-4 text-sm font-bold text-orange-700 disabled:cursor-not-allowed disabled:opacity-60"
                type="button"
                onClick={sendOtp}
                disabled={!phone || otpStatus === "loading" || otpStatus === "verified"}
              >
                {otpSent ? "Resend OTP" : "Send OTP"}
              </button>
              <button
                className="h-11 rounded-md bg-slate-950 px-4 text-sm font-bold text-white disabled:cursor-not-allowed disabled:opacity-60"
                type="button"
                onClick={verifyOtp}
                disabled={!otpSent || !otp || otpStatus === "loading" || otpStatus === "verified"}
              >
                Verify
              </button>
            </div>
          </div>
          {otpMessage ? (
            <p className={otpStatus === "error" ? "mt-3 text-sm font-semibold text-red-700" : "mt-3 text-sm font-semibold text-green-700"}>
              {otpMessage}
            </p>
          ) : null}
        </div>
      ) : (
        <label className={labelClass}>
          Subject
          <input className={inputClass} name="subject" type="text" required />
        </label>
      )}
      {mode === "contact" ? (
        <label className={labelClass}>
          Message
          <textarea
            className="min-h-36 rounded-md border border-slate-300 px-3 py-3 outline-none focus:ring-2 focus:ring-orange-500"
            name="message"
            required
          />
        </label>
      ) : null}
      <button
        className="h-11 rounded-md bg-orange-600 px-5 text-sm font-bold text-white hover:bg-orange-700 disabled:cursor-not-allowed disabled:opacity-70"
        type="submit"
        disabled={status === "loading" || (mode === "join" && !verificationToken)}
      >
        {status === "loading" ? "Submitting..." : mode === "join" ? "Submit Membership" : "Send Enquiry"}
      </button>
      {message ? (
        <p className={status === "error" ? "text-sm font-semibold text-red-700" : "text-sm font-semibold text-green-700"}>
          {message}
        </p>
      ) : null}
    </form>
  );
}
