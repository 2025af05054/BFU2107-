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
        <div className="flex items-center justify-between text-black"><Icon className="bg-accent rounded-md p-2" size={42} strokeWidth={1.6}/><span className="text-sm">0{i+1}</span></div>
        <h3 className="text-xl font-semibold mt-5 mb-2">{name}</h3><p className="copy">{text}</p>
      </li>)}
    </ol>
  </section>;
}

export default function IndustryHome(){
  return <>
    <section className="frame pt-8 sm:pt-12 pb-9">
      <div className="text-center">
        <p className="eyebrow">B2B sourcing · India to Europe</p>
        <h1 className="mt-3 font-bold tracking-[-.05em] text-[clamp(2.1rem,4.3vw,4rem)] leading-[1.08]">What are you sourcing?</h1>
        <p className="copy mt-3 sm:text-lg">Explore Indian manufacturers and request a quote for your next order.</p>
      </div>
      <div className="grid md:grid-cols-2 gap-7 md:gap-5 lg:gap-8 mt-8 lg:mt-10">
        {industries.map(line=><article key={line.path} className="rounded-xl border overflow-hidden bg-white shadow-card">
          <Link to={line.path} className="block group focus-visible:outline-offset-[-4px]">
            <div className="flex items-center justify-between gap-2 py-4 px-4 lg:px-6 bg-black text-white">
              <h2 className="text-[clamp(1.1rem,2vw,1.8rem)] leading-tight font-semibold">{line.title}</h2>
              <span className="bg-accent text-black rounded-full p-2 motion-safe:transition-transform group-hover:rotate-45"><ArrowUpRight size={20} aria-hidden/></span>
            </div>
            <div className="overflow-hidden">
              <img src={'/industries/'+line.image+'-range.webp'}
                srcSet={'/industries/'+line.image+'-range-small.webp 768w, /industries/'+line.image+'-range.webp 1536w'}
                sizes="(max-width: 767px) 94vw, (max-width: 1440px) 44vw, 624px"
                width={1536} height={1024} alt={line.alt}
                className="w-full motion-safe:transition-transform duration-500 group-hover:scale-[1.025]"/>
            </div>
            <p className="copy pt-4 px-4 lg:px-6">{line.summary}</p>
          </Link>
          <div className="flex flex-wrap gap-x-6 gap-y-3 px-4 lg:px-6 pt-3 pb-6">
            {line.links.map(([title,to])=><Link key={to} className="inline-link" to={to}>{title}<ArrowUpRight size={15}/></Link>)}
          </div>
        </article>)}
      </div>
      <p className="text-xs text-muted-foreground mt-4 text-center">AI-generated examples illustrate the range. Confirm specifications and availability by enquiry.</p>
    </section>
    <section className="bg-accent">
      <div className="frame flex flex-wrap items-center justify-between gap-6 py-8">
        <div><h2 className="font-semibold text-2xl">Have a specific product in mind?</h2>
          <p className="mt-1">Share the specifications, quantity and delivery destination with our team.</p></div>
        <Link to="/enquiry" className="bg-black text-white font-semibold py-3 px-5 rounded-lg inline-flex items-center gap-4">Request a quote <ArrowRight size={18}/></Link>
      </div>
    </section>
    <Process/>
  </>;
}
