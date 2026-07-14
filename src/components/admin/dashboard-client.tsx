"use client";

import { useEffect, useState } from "react";
import { CalendarDays, Image, Newspaper, Users } from "lucide-react";
import type { DashboardStats } from "@/types/cms";

const stats = [
  { key: "totalMembers", label: "Total Members", icon: Users },
  { key: "totalNews", label: "Total News", icon: Newspaper },
  { key: "totalEvents", label: "Total Events", icon: CalendarDays },
  { key: "totalGalleryImages", label: "Gallery Images", icon: Image }
] as const;

export function DashboardClient() {
  const [data, setData] = useState<DashboardStats | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/admin/dashboard")
      .then((response) => response.json())
      .then((result) => {
        if (result.ok) {
          setData(result.data);
        } else {
          setError(result.message ?? "Unable to load dashboard");
        }
      })
      .catch(() => setError("Unable to load dashboard"));
  }, []);

  return (
    <div className="space-y-6">
      {error ? (
        <div className="rounded-md border border-red-200 bg-red-50 p-4 text-sm font-semibold text-red-700">
          {error}
        </div>
      ) : null}
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.key} className="rounded-md border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <p className="text-sm font-bold text-slate-600">{stat.label}</p>
                <Icon className="text-orange-600" size={20} aria-hidden="true" />
              </div>
              <p className="mt-4 text-3xl font-black text-slate-950">
                {data ? data[stat.key] : "-"}
              </p>
            </div>
          );
        })}
      </div>
      <div className="rounded-md border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="text-lg font-black text-slate-950">Recent Registrations</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="text-slate-500">
              <tr>
                <th className="py-2 pr-4">Name</th>
                <th className="py-2 pr-4">Phone</th>
                <th className="py-2 pr-4">State</th>
                <th className="py-2 pr-4">Status</th>
              </tr>
            </thead>
            <tbody>
              {(data?.recentRegistrations ?? []).map((member) => (
                <tr key={member._id ?? member.email} className="border-t border-slate-100">
                  <td className="py-3 pr-4 font-semibold">{member.name}</td>
                  <td className="py-3 pr-4">{member.phone}</td>
                  <td className="py-3 pr-4">{member.state}</td>
                  <td className="py-3 pr-4">{member.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
