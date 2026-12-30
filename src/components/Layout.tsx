import { ReactNode, useEffect } from "react";
import Header from "./Header";
import Footer from "./Footer";

import { useLocation } from "react-router-dom";

const pages: Record<string, [string, string]> = {
  "/home": ["Sourcing from India", "Explore industrial parts, furniture and handcrafted décor from India."],
  "/engineering": ["Engineering & metals", "Source castings, forgings and CNC-machined components from India."],
  "/furniture": ["Wholesale furniture", "Enquire about Indian wood and metal furniture for wholesale and hospitality."],
  "/handicrafts": ["Indian handicrafts", "Source handmade wooden accessories and metal décor for retailers."],
  "/furniture/jodhpur": ["Jodhpur furniture", "Plan a Jodhpur furniture enquiry covering materials, sampling and export packing."],
};

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  const { pathname, hash, search } = useLocation();
  useEffect(() => {
    if (hash === "#brief") document.getElementById("brief")?.scrollIntoView();
    else if (!hash && pages[pathname]) window.scrollTo(0, 0);
  }, [pathname, hash, search]);

  useEffect(() => {
    const page = pages[pathname];
    if (!page) return;
    const title = document.title;
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')!;
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]')!;
    const previous = [canonical.href, description.content];
    document.title = page[0] + " | BUY FOR US";
    canonical.href = "https://buyforus.in" + (pathname === "/home" ? "/" : pathname);
    description.content = page[1];
    return () => {
      document.title = title;
      [canonical.href, description.content] = previous;
    };
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default Layout;