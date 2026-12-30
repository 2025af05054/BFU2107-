import { families } from '@/lib/engineering';
import WorkspaceNav from "./WorkspaceNav";
import { ReactNode, useEffect, useLayoutEffect } from "react";
import Header from "./Header";
import Footer from "./Footer";

import { useLocation } from "react-router-dom";

const pages: Record<string, [string, string]> = {
  "/about": ["About us", "Meet the sourcing team connecting European businesses with Indian manufacturers."],
  "/support": ["Contact", "Contact BUY FOR US about a sourcing project, order or account."],
  "/enquiry": ["Start an enquiry", "Request a quote, sample or catalogue from India."],
  "/how-it-works": ["How sourcing works", "Plan a brief, review samples and confirm delivery terms."],
  "/castings": ["Castings catalogue", "Search casting capabilities by process, material and region."],
  "/manufacturers": ["Manufacturer directory", "Research Indian foundries and manufacturing capabilities."],
  "/products": ["Supplier products", "Browse products and prepare a request for quotation."],
  "/suppliers": ["Supplier directory", "Explore supplier portfolios."],
  "/terms": ["Terms", "BUY FOR US terms and conditions."],
  "/policy": ["Privacy", "BUY FOR US privacy policy."],
  "/home": ["Sourcing from India", "Explore industrial parts, furniture and handcrafted décor from India."],
  ...Object.fromEntries(families.map(f => ['/engineering/'+f.slug, [f.title+' from India', f.summary+'. Request a quote, inspection and delivery to Europe.'] as [string,string]])),
  "/engineering": ["Engineering & Metals", "Source castings, forgings and CNC-machined components from India."],
  "/furniture": ["Furniture & Handicrafts", "Enquire about Indian furniture and handcrafted décor for wholesale and hospitality."],
  "/handicrafts": ["Indian handicrafts", "Source handmade wooden accessories and metal décor for retailers."],
  "/furniture/jodhpur/manufacturers": ["Jodhpur manufacturers", "Find furniture and handicraft manufacturers in Jodhpur by product, location or category."],
  "/furniture/jodhpur": ["Jodhpur furniture", "Plan a Jodhpur furniture enquiry covering materials, sampling and export packing."],
};

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  const { pathname, hash, search } = useLocation();
  useEffect(() => {
    if (hash === "#brief") document.getElementById("brief")?.scrollIntoView();
  }, [pathname, hash, search]);
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0);
  }, [pathname, hash]);

  useLayoutEffect(() => {
    const page = pages[pathname] ?? [pathname.split('/')[1]?.replace(/-/g, ' ') || 'Home', 'BUY FOR US sourcing and account services.'];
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
      <WorkspaceNav />
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default Layout;