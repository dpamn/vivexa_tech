import { Suspense } from "react";
import { LoginForm } from "@/components/admin/login-form";
import { createMetadata } from "@/lib/utils";

export const metadata = createMetadata("Admin Login", "Secure CMS login for Vivexa Tech administrators.");

export default function LoginPage() {
  return (
    <main className="grid min-h-screen place-items-center bg-slate-100 px-4 py-12">
      <section className="w-full max-w-md rounded-md border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-sm font-bold uppercase text-orange-700">Admin CMS</p>
        <h1 className="mt-2 text-3xl font-black text-slate-950">Login</h1>
        <p className="mt-2 text-sm text-slate-600">
          Use the configured administrator credentials to manage website content.
        </p>
        <div className="mt-6">
          <Suspense>
            <LoginForm />
          </Suspense>
        </div>
      </section>
    </main>
  );
}
