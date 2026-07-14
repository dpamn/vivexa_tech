"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  CalendarDays,
  Contact,
  Gauge,
  Image,
  Images,
  LogOut,
  MessageSquareText,
  Newspaper,
  Settings,
  UserRound,
  Users
} from "lucide-react";
import { cn } from "@/lib/utils";

const adminLinks = [
  { label: "Dashboard", href: "/admin", icon: Gauge },
  { label: "Hero Banners", href: "/admin/hero-banners", icon: Image },
  { label: "Leadership", href: "/admin/leaders", icon: UserRound },
  { label: "Gallery", href: "/admin/gallery", icon: Images },
  { label: "News", href: "/admin/news", icon: Newspaper },
  { label: "Events", href: "/admin/events", icon: CalendarDays },
  { label: "Members", href: "/admin/members", icon: Users },
  { label: "Mobile Verifications", href: "/admin/verifications", icon: MessageSquareText },
  { label: "Contacts", href: "/admin/contacts", icon: Contact },
  { label: "Settings", href: "/admin/settings", icon: Settings }
];

export function AdminNav() {
  const pathname = usePathname();
  const router = useRouter();

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/auth/login");
    router.refresh();
  }

  return (
    <aside className="border-b border-slate-200 bg-white lg:fixed lg:inset-y-0 lg:left-0 lg:w-72 lg:border-b-0 lg:border-r">
      <div className="flex h-16 items-center justify-between px-4 lg:h-20">
        <Link href="/admin" className="font-black text-slate-950">
          Vivexa Tech CMS
        </Link>
        <Link href="/" className="text-sm font-semibold text-orange-700 lg:hidden">
          View Site
        </Link>
      </div>
      <nav className="flex gap-2 overflow-x-auto px-4 pb-4 lg:block lg:space-y-1 lg:overflow-visible">
        {adminLinks.map((item) => {
          const active = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "inline-flex h-11 shrink-0 items-center gap-3 rounded-md px-3 text-sm font-bold text-slate-700 hover:bg-orange-50 hover:text-orange-700 lg:flex",
                active && "bg-orange-100 text-orange-800"
              )}
            >
              <Icon size={18} aria-hidden="true" />
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="hidden px-4 py-4 lg:absolute lg:bottom-0 lg:block lg:w-full">
        <Link
          href="/"
          className="mb-2 flex h-11 items-center justify-center rounded-md border border-slate-300 text-sm font-bold text-slate-700"
        >
          View Public Site
        </Link>
        <button
          type="button"
          onClick={logout}
          className="flex h-11 w-full items-center justify-center gap-2 rounded-md bg-slate-950 text-sm font-bold text-white"
        >
          <LogOut size={16} aria-hidden="true" />
          Logout
        </button>
      </div>
    </aside>
  );
}
