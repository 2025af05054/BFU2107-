import { ArrowRight, ArrowUpRight, Factory, ClipboardList, PackageCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { industries } from '@/lib/industries';

export function Process() {
  return <section className="frame section-space">
    <p className="eyebrow">How it works</p>
    <h2 className="display mt-4">From first brief to delivery</h2>
    <ol className="grid md:grid-cols-3 gap-7 mt-9">
      {[
        { icon: ClipboardList, name:'Share your requirements', text:'Tell us the product, materials, order quantity and destination. Include the delivery date you have in mind.' },
        { icon: Factory, name:'Review a manufacturer', text:'Compare the proposed process, sample options and relevant supplier documents against your specifications.' },
        { icon: PackageCheck, name:'Agree on the order', text:'Confirm price, lead time, inspection criteria, packing and shipping responsibilities in writing before production.' },
      ].map(({icon: Icon,name,text},i)=><li key={name} className="border-t pt-5">
        <div className="flex items-center justify-between text-[#94603b]"><Icon size={26} strokeWidth={1.5}/><span className="text-sm">0{i+1}</span></div>
        <h3 className="text-xl font-semibold mt-5 mb-2">{name}</h3><p className="copy">{text}</p>
      </li>)}
    </ol>
  </section>;
}

export default function IndustryHome(){
  return <>
    <section className="bg-[#f5f2eb]">
      <div className="frame grid items-center lg:grid-cols-[.96fr_1.04fr] gap-8 lg:gap-14 py-9 lg:py-14">
        <div>
          <p className="eyebrow">B2B sourcing · India to Europe</p>
          <h1 className="display mt-6">Your sourcing<br/>team <em className="text-[#a24e2c]">in India.</em></h1>
          <p className="copy mt-6 max-w-lg text-lg">Find Indian manufacturers for precision components, furniture and handicrafts. Get help with supplier selection, samples and quotations for your European business.</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-4 mt-8">
            <Link to="/enquiry" className="action inline-flex">Request a quote <ArrowRight size={18}/></Link>
            <Link to="/how-it-works" className="inline-link">How sourcing works</Link>
          </div>
        </div>
        <img fetchPriority="high" src="/industries/materials.webp" width="1536" height="1024" alt="Illustration of a cast pump housing, hammered brass bowl and fluted wooden cabinet" className="w-full lg:aspect-[1.28] object-cover rounded-xl"/>
      </div>
    </section>
    <section className="frame section-space">
      <div className="flex flex-wrap justify-between items-end gap-4 mb-7">
        <h2 className="display">What are you sourcing?</h2>
        <Link to="/manufacturers" className="inline-link">Find a foundry <ArrowUpRight size={16}/></Link>
      </div>
      <div className="grid md:grid-cols-3 gap-7">
        {industries.map(i=><article key={i.path}>
          <Link to={i.path} className="block group">
            <div className="overflow-hidden rounded-lg"><img width={1536} height={1024} className="w-full motion-safe:transition-transform duration-500 group-hover:scale-105" src={'/industries/'+i.image+'.webp'} alt=""/></div>
            <h3 className="flex justify-between items-center gap-2 mt-5 text-xl lg:text-2xl font-semibold tracking-tight">{i.title}<ArrowUpRight size={20}/></h3>
            <p className="copy mt-1">{i.summary}</p>
          </Link>
          <Link className="inline-link mt-4" to={i.to}>{i.action}</Link>
        </article>)}
      </div>
      <p className="mt-6 text-xs text-muted-foreground">AI-generated examples illustrate sourcing categories. Product specifications and availability are confirmed by enquiry.</p>
    </section>
    <section className="bg-[#123f38] text-white">
      <div className="frame grid md:grid-cols-2 items-center gap-8 lg:gap-16 py-12">
        <img loading="lazy" src="/industries/jodhpur.webp" width="1536" height="1024" alt="Illustration of a craftsperson fitting a drawer" className="rounded-lg"/>
        <div>
          <p className="uppercase text-xs tracking-[.17em] text-[#f2c096]">Regional focus · Rajasthan</p>
          <h2 className="display text-white my-5">Furniture from Jodhpur</h2>
          <p className="max-w-md text-white/80 leading-7">Planning a private-label collection? Specify the wood, joinery and finish, then discuss samples and packed dimensions before placing a bulk order.</p>
          <Link className="mt-6 inline-flex items-center gap-3 border-b pb-1" to="/furniture/jodhpur">Explore Jodhpur <ArrowRight size={18}/></Link>
        </div>
      </div>
    </section>
    <Process/>
  </>;
}
