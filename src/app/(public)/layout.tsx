import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { ScrollToTop } from "@/components/layout/scroll-to-top";
import { getSettings } from "@/services/public-content";

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const settings = await getSettings();

  return (
    <div className="flex flex-1 flex-col overflow-x-hidden bg-white">
      <Navbar settings={settings} />

      <main className="flex-1 bg-white">
        {children}
      </main>

      <Footer settings={settings} />
      <ScrollToTop />
    </div>
  );
}