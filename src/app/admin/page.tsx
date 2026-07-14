import { DashboardClient } from "@/components/admin/dashboard-client";
import { createMetadata } from "@/lib/utils";

export const metadata = createMetadata("Admin Dashboard", "CMS dashboard for members, news, events, gallery, and registrations.");

export default function AdminDashboardPage() {
  return (
    <>
      <div className="mb-6">
        <p className="text-sm font-bold uppercase text-orange-700">Dashboard</p>
        <h1 className="text-3xl font-black text-slate-950">CMS Overview</h1>
      </div>
      <DashboardClient />
    </>
  );
}
