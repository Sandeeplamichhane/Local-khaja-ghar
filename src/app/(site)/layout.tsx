import { Footer } from "@/components/Footer";
import { MenuProvider } from "@/components/MenuProvider";
import { MobileOrderBar } from "@/components/MobileOrderBar";
import { Navbar } from "@/components/Navbar";
import { OrderProvider } from "@/components/OrderProvider";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { getContent, liveMenu } from "@/lib/content";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const menu = liveMenu(await getContent());
  return (
    <div className="flex min-h-dvh flex-col pb-[calc(4.75rem+env(safe-area-inset-bottom))] md:pb-0">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded focus:bg-white focus:px-4 focus:py-3 focus:text-forest"
      >
        Skip to content
      </a>
      <MenuProvider menu={menu}>
        <OrderProvider>
          <Navbar />
          <main id="content" className="flex-1">
            {children}
          </main>
          <Footer />
          <MobileOrderBar />
          <WhatsAppButton />
        </OrderProvider>
      </MenuProvider>
    </div>
  );
}
