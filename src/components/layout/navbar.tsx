"use client";

import { ChevronDown, Menu, Search, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { actionNav, mainNav, siteInfo } from "@/data/site";
import { cn } from "@/lib/utils";
import type { SiteSettings } from "@/types/cms";

type NavbarProps = {
  settings?: SiteSettings;
};

export function Navbar({ settings }: NavbarProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const siteName = settings?.partyName ?? siteInfo.name;
  const shortName = siteName
    .split(/\s+/)
    .map((word) => word[0])
    .join("")
    .slice(0, 3)
    .toUpperCase();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-slate-950/90 text-white backdrop-blur-xl">
      <div className="hidden border-b border-white/10 bg-slate-900/80 text-xs text-slate-200 lg:block">
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-between px-6 lg:px-8">
          <span>{siteInfo.tagline}</span>
          <div className="flex items-center gap-5">
            <Link href="/news-updates" className="hover:text-orange-300">
              Latest Updates
            </Link>
            <Link href="/contact" className="hover:text-orange-300">
              Contact Us
            </Link>
            <button
              className="inline-flex items-center gap-1 hover:text-orange-300"
              type="button"
              aria-label="Open search"
            >
              <Search size={14} aria-hidden="true" /> Search
            </button>
          </div>
        </div>
      </div>

      <nav
        className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6 lg:h-16 lg:px-8"
        aria-label="Primary navigation"
      >
        <Link
          href="/"
          className="flex items-center gap-3 focus:outline-none focus:ring-2 focus:ring-orange-400"
        >
          {settings?.logo?.url ? (
            <Image
              src={settings.logo.url}
              alt={siteName}
              width={44}
              height={44}
              className="h-11 w-11 rounded-md object-contain"
            />
          ) : (
            <span className="grid h-11 w-11 place-items-center rounded-md bg-orange-600 text-base font-black text-white shadow-sm">
              {shortName}
            </span>
          )}
          <span className="leading-tight">
            <span className="block text-sm font-bold uppercase sm:text-base">
              {siteName}
            </span>
            <span className="hidden text-xs text-slate-300 sm:block">
              Political Organisation
            </span>
          </span>
        </Link>

        <div className="hidden items-center gap-0.5 lg:flex">
          {mainNav.map((item) => {
            const active =
              pathname === item.href ||
              (item.href !== "/" && pathname.startsWith(item.href));

            if (item.children) {
              return (
                <div className="group relative" key={item.label}>
                  <Link
                    href={item.href}
                    className={cn(
                      "inline-flex h-8 items-center gap-1 rounded-md px-2.5 text-xs font-semibold transition hover:bg-white/10",
                      active && "text-orange-300"
                    )}
                  >
                    {item.label}
                    <ChevronDown size={13} aria-hidden="true" />
                  </Link>
                  <div className="invisible absolute left-0 top-full w-56 translate-y-2 rounded-md border border-slate-200 bg-white p-2 text-slate-950 opacity-0 shadow-xl transition group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block rounded-md px-3 py-2 text-xs font-semibold hover:bg-orange-50"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                </div>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "inline-flex h-8 items-center rounded-md px-2.5 text-xs font-semibold transition hover:bg-white/10",
                  active && "text-orange-300"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        <div className="hidden items-center gap-2 lg:flex">
          {actionNav.map((item, index) => (
            <Link
              key={item.label}
              href={item.href}
              className={cn(
                "rounded-md px-3 py-1.5 text-xs font-bold transition",
                index === 0
                  ? "border border-orange-400 text-orange-200 hover:bg-orange-500 hover:text-white"
                  : "bg-orange-600 text-white hover:bg-orange-700"
              )}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-white/15 lg:hidden"
          aria-label="Open menu"
          aria-expanded={open}
          onClick={() => setOpen(true)}
        >
          <Menu aria-hidden="true" />
        </button>
      </nav>

      {open ? (
        <div className="fixed inset-0 z-50 bg-slate-950 text-white shadow-2xl lg:hidden">
            <div className="flex h-16 items-center justify-between border-b border-white/10 px-4">
              <span className="font-bold">Menu</span>
              <button
                type="button"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/15"
                aria-label="Close menu"
                onClick={() => setOpen(false)}
              >
                <X aria-hidden="true" />
              </button>
            </div>
            <div className="h-[calc(100vh-4rem)] overflow-y-auto px-4 py-5">
              <div className="space-y-2">
                {mainNav.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-md border border-white/10 bg-slate-900 p-3 shadow-sm"
                  >
                    <Link
                      href={item.href}
                      className="block text-base font-bold"
                      onClick={() => setOpen(false)}
                    >
                      {item.label}
                    </Link>
                    {item.children ? (
                      <div className="mt-3 grid gap-2">
                        {item.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            onClick={() => setOpen(false)}
                            className="rounded-md bg-slate-800 px-3 py-2 text-sm text-slate-100"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    ) : null}
                  </div>
                ))}
              </div>
              <div className="mt-5 grid grid-cols-2 gap-3">
                {actionNav.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="flex h-12 items-center justify-center rounded-md bg-orange-600 font-bold text-white"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
        </div>
      ) : null}
    </header>
  );
}
