import { Send } from "lucide-react";
import { socialLinks } from "@/data/site";

type SocialLinksProps = {
  tone?: "light" | "dark";
  links?: Array<{ label: string; href: string }>;
};

export function SocialLinks({ tone = "light", links }: SocialLinksProps) {
  const renderedLinks = links?.length
    ? links.map((link) => ({
        ...link,
        icon:
          socialLinks.find(
            (social) => social.label.toLowerCase() === link.label.toLowerCase()
          )?.icon ?? Send
      }))
    : socialLinks;

  return (
    <ul className="flex items-center gap-2" aria-label="Social links">
      {renderedLinks.map((social) => {
        const Icon = social.icon;
        return (
          <li key={social.label}>
            <a
              href={social.href}
              target="_blank"
              rel="noreferrer"
              aria-label={social.label}
              className={
                tone === "light"
                  ? "inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 text-white transition hover:border-orange-400 hover:bg-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-400"
                  : "inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-700 transition hover:border-orange-500 hover:text-orange-600 focus:outline-none focus:ring-2 focus:ring-orange-400"
              }
            >
              <Icon aria-hidden="true" size={17} />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
