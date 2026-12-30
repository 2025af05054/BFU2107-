import { Link } from "react-router-dom";
import { industries, company, resources, sales } from "@/lib/industries";
import { Brand } from "./Header";

export default function Footer() {
  const groups = { Industries: industries, Catalogues: resources, Company: [...company,{path:'/auth?join=supplier',title:'Register as a supplier'}] };
  return <footer className="bg-black text-white">
    <div className="frame">
      <div className="grid grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr] py-14 gap-8">
        <div className="col-span-2 lg:col-span-1">
          <Brand/>
          <p className="mt-4 mb-5 text-white/75 max-w-xs">Sourcing from India for European manufacturers, wholesalers and retail brands.</p>
          <a href={'mailto:'+sales} className="underline underline-offset-4">{sales}</a>
          <a className="block mt-2" href="tel:+919653987673">+91 96539 87673</a>
        </div>
        {Object.entries(groups).map(([title,items])=><div key={title}>
          <h2 className="font-semibold text-accent mb-4">{title}</h2>
          {items.map(i=><Link className="block w-fit text-sm py-1.5 text-white/80 hover:underline" key={i.path} to={i.path}>{i.title}</Link>)}
        </div>)}
      </div>
      <div className="flex flex-wrap items-center gap-5 py-6 border-t border-white/20 text-sm text-white/75">
        <span className="mr-auto">© {new Date().getFullYear()} BUY FOR US · Gurugram, India</span>
        <Link to="/terms">Terms</Link><Link to="/policy">Privacy</Link>
      </div>
    </div>
  </footer>;
}
