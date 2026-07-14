import type { Metadata } from "next";
import { siteInfo } from "@/data/site";
import { ScrollReset } from "@/components/layout/scroll-reset";
import "@/styles/globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://vivexatech.local"),
  title: {
    default: siteInfo.name,
    template: `%s | ${siteInfo.name}`
  },
  description:
    "Official political organisation portal rebuilt with Next.js, TypeScript, Tailwind CSS, Framer Motion, and accessible UI patterns."
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="flex min-h-full flex-col">
        <ScrollReset />
        {children}
      </body>
    </html>
  );
}
