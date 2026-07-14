"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextParam = searchParams.get("next");
  const next = nextParam?.startsWith("/") && !nextParam.startsWith("//") ? nextParam : "/admin";
  const [status, setStatus] = useState("");

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("Signing in...");
    const formData = new FormData(event.currentTarget);
    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(Object.fromEntries(formData.entries()))
    });
    const result = await response.json();
    if (result.ok) {
      router.push(next);
      router.refresh();
    } else {
      setStatus(result.message ?? "Login failed");
    }
  }

  return (
    <form className="grid gap-4" onSubmit={submit}>
      <label className="grid gap-2 text-sm font-bold text-slate-700">
        Email
        <input className="h-11 rounded-md border border-slate-300 px-3 outline-none focus:ring-2 focus:ring-orange-500" name="email" type="email" required />
      </label>
      <label className="grid gap-2 text-sm font-bold text-slate-700">
        Password
        <input className="h-11 rounded-md border border-slate-300 px-3 outline-none focus:ring-2 focus:ring-orange-500" name="password" type="password" required />
      </label>
      <button className="h-11 rounded-md bg-orange-600 px-5 text-sm font-bold text-white" type="submit">
        Login
      </button>
      {status ? <p className="text-sm font-semibold text-slate-600">{status}</p> : null}
    </form>
  );
}
