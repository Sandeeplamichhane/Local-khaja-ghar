import { MenuProvider } from "@/components/MenuProvider";
import { Navbar } from "@/components/Navbar";
import { OrderBar } from "@/components/OrderBar";
import { OrderProvider } from "@/components/OrderProvider";
import { currentOffers, getContent, liveMenu, offerItems } from "@/lib/content";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const content = await getContent();
  const menu = [...offerItems(currentOffers(content)), ...liveMenu(content)];
  return (
    <MenuProvider menu={menu}>
      <OrderProvider>
        <Navbar />
        <main>{children}</main>
        <OrderBar />
      </OrderProvider>
    </MenuProvider>
  );
}
