import Image from "next/image";
import Link from "next/link";
import { footerGroups, siteInfo } from "@/data/site";
import { SocialLinks } from "@/components/shared/social-links";
import type { SiteSettings } from "@/types/cms";

type FooterProps = {
  settings?: SiteSettings;
};

export function Footer({ settings }: FooterProps) {
  const siteName = settings?.partyName ?? siteInfo.name;
  const shortName = siteName
    .split(/\s+/)
    .map((word) => word[0])
    .join("")
    .slice(0, 3)
    .toUpperCase();

  return (
    <footer className="shrink-0 bg-slate-950 text-white">
      <section className="border-b border-white/10 bg-slate-900 py-8">
        <div className="mx-auto grid max-w-7xl gap-4 px-4 sm:px-6 lg:grid-cols-[1fr_auto] lg:items-center lg:px-8">
          <div>
            <h2 className="text-2xl font-bold">Subscribe for Updates</h2>
            <p className="mt-2 text-sm text-slate-300">
              Receive public programmes, speeches, and organisational updates.
            </p>
          </div>
          <form
            className="flex max-w-xl flex-col gap-3 sm:flex-row"
            aria-label="Subscribe for updates"
          >
            <input
              className="h-11 min-w-0 rounded-md border border-white/10 bg-white px-4 text-sm text-slate-950 outline-none focus:ring-2 focus:ring-orange-500 sm:w-80"
              placeholder="Email or mobile number"
              type="text"
            />
            <button
              className="h-11 rounded-md bg-orange-600 px-5 text-sm font-bold text-white hover:bg-orange-700"
              type="submit"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_2fr]">
          <div>
            <div className="flex items-center gap-3">
              {settings?.logo?.url ? (
                <Image
                  src={settings.logo.url}
                  alt={siteName}
                  width={48}
                  height={48}
                  className="h-12 w-12 rounded-md object-contain"
                />
              ) : (
                <span className="grid h-12 w-12 place-items-center rounded-md bg-orange-600 font-black">
                  {shortName}
                </span>
              )}
              <div>
                <p className="font-bold uppercase">{siteName}</p>
                <p className="text-sm text-slate-300">{siteInfo.tagline}</p>
              </div>
            </div>
            <p className="mt-5 max-w-md text-sm leading-6 text-slate-300">
              {settings?.footerContent ??
                "A modern political organisation website rebuilt with typed content, accessible navigation, responsive sections, and production-ready Next.js architecture."}
            </p>
            <div className="mt-5">
              <SocialLinks links={settings?.socialLinks} />
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {footerGroups.map((group) => (
              <div key={group.title}>
                <h3 className="text-sm font-bold uppercase text-orange-300">
                  {group.title}
                </h3>
                <ul className="mt-4 space-y-2 text-sm text-slate-300">
                  {group.links.map((link) => (
                    <li key={`${group.title}-${link.label}-${link.href}`}>
                      <Link className="hover:text-white" href={link.href}>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-5">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 text-sm text-slate-400 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <p>{settings?.address ?? siteInfo.address}</p>
          <p>Copyright &copy; 2026 {siteName}</p>
        </div>
      </div>
    </footer>
  );
}
