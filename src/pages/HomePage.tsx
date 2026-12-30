import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Search, Factory, Hammer, Cog, Layers, Gauge, Wrench, Settings, Cylinder, Boxes } from 'lucide-react';
import { families, type Family } from '@/lib/engineering';

const icons = {castings: Factory, forgings: Hammer, machining: Cog, fabrication: Layers,
  'pumps-valves': Gauge, fasteners: Wrench, transmission: Settings, pipes: Cylinder, metals: Boxes};

const steps = [
  ['Supplier selection', 'We look for Indian manufacturers that can meet your grade, dimensions and order volume. Ask for evidence of similar work and current certificates.'],
  ['Cost & purchasing', 'Compare unit price, tooling ownership, sample cost, lead time and payment terms. Agree on our fee, who places the purchase order and who pays the factory.'],
  ['Sample & inspection', 'Set acceptance criteria before production. Request a first article, material records or independent inspection and decide who releases the shipment.'],
  ['Packing & freight', 'Specify corrosion protection and crate or pallet limits. Request sea or air freight to a named port or postcode, including insurance options.'],
  ['Export documents', 'Agree who prepares the commercial invoice, packing list, transport document and any required origin evidence. Request copies before dispatch.'],
  ['Import & delivery', 'Identify the importer and customs broker. Confirm classification, duty, VAT, product requirements and local delivery costs with them before ordering.'],
];

function Service() {
  return <section className="bg-black text-white">
    <div className="frame section-space">
      <p className="text-accent text-sm font-semibold uppercase tracking-widest">India to Europe</p>
      <h2 className="mt-3 text-3xl md:text-5xl font-semibold tracking-tight">From factory selection to delivery</h2>
      <p className="mt-4 text-neutral-300 max-w-2xl">Choose the stages you want BUY FOR US to coordinate. We agree the scope, costs and responsibilities with you before you commit.</p>
      <ol className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 my-10">
        {steps.map(([title,body],i)=><li key={title} className="border-t border-neutral-700 pt-5">
          <h3 className="font-semibold text-xl"><span className="text-accent mr-3 font-mono text-sm">0{i+1}</span>{title}</h3>
          <p className="mt-3 leading-7 text-neutral-300">{body}</p>
        </li>)}
      </ol>
      <Link className="action inline-flex" to={enquire('Sourcing support from India to Europe')}>Discuss your shipment <ArrowUpRight size={18}/></Link>
    </div>
  </section>;
}

function enquire(product='') {
  const brief = product && [product,'Grade / specification: ','Quantity and repeat demand: ','Destination and required date: ','Support needed (purchasing, inspection, freight, import coordination): '].join('\n');
  return '/enquiry?line=engineering&item='+encodeURIComponent(brief);
}

function Foundries() {
  return <aside className="bg-muted rounded-xl p-6 md:p-8">
    <h2 className="text-xl font-semibold">Research Indian foundries</h2>
    <p className="copy mt-2">Explore provisional listings. We’ll confirm capability, documents and availability for your part before proposing a supplier.</p>
    <div className="flex flex-wrap gap-5 mt-4">
      <Link className="inline-link" to="/castings">Castings catalogue <ArrowRight size={16}/></Link>
      <Link className="inline-link" to="/manufacturers">Foundry directory <ArrowRight size={16}/></Link>
    </div>
  </aside>;
}

function Detail({family:f}:{family:Family}) {
  return <div className="frame py-10 md:py-14">
    <Link className="inline-link" to="/engineering"><ArrowLeft size={16}/> Engineering &amp; Metals</Link>
    <h1 className="mt-8 text-4xl md:text-6xl font-bold tracking-tight">{f.title}</h1>
    <div className="grid lg:grid-cols-[1.35fr_1fr] gap-10 mt-8 items-start">
      <div>
        <h2 className="eyebrow">Select a range to start an enquiry</h2>
        <div className="my-5 divide-y border-y">
          {f.groups.map(([name,items])=><Link key={name} to={enquire(f.title+' / '+name)} className="flex items-center justify-between gap-3 py-6 group">
            <div><h3 className="text-xl font-semibold">{name}</h3><p className="copy mt-1">{items}</p></div>
            <ArrowUpRight className="rounded-full bg-muted group-hover:bg-accent shrink-0 p-2" size={40}/>
          </Link>)}
        </div>
        <h2 className="font-semibold text-lg">Materials to discuss</h2>
        <p className="copy mt-2 mb-7">{f.materials}. Confirm grade and process compatibility for your application.</p>
        {f.slug==='castings' && <Foundries/>}
      </div>
      <aside className="bg-black text-white p-6 md:p-9 rounded-xl">
        <h2 className="text-2xl font-semibold">Prepare your quotation request</h2>
        <h3 className="mt-6 mb-1 text-accent font-semibold">Technical details</h3>
        <p className="leading-7">{f.specify}.</p>
        <h3 className="mt-5 mb-1 text-accent font-semibold">Quality checks</h3>
        <p className="leading-7">{f.check}</p>
        <h3 className="mt-5 mb-1 text-accent font-semibold">Delivery</h3>
        <p className="leading-7">Include lot size, annual demand, destination postcode, target date and preferred Incoterm with named place.</p>
        <Link className="action inline-flex mt-7" to={enquire(f.title+'\n'+f.specify+': ')}>Start an enquiry <ArrowRight size={17}/></Link>
        <Link className="block underline underline-offset-4 mt-5 text-sm" to="/rfq">Use a buyer account for a tracked RFQ</Link>
      </aside>
    </div>
    <nav aria-label="Other engineering categories" className="flex flex-wrap gap-3 mt-10">
      {families.filter(item=>item!==f).map(item=><Link className="rounded-md border px-3 py-2 text-sm hover:bg-accent" key={item.slug} to={'/engineering/'+item.slug}>{item.title}</Link>)}
    </nav>
  </div>;
}

function Finder(){
  const [query,setQuery]=useState('');
  const [material,setMaterial]=useState('');
  const words=query.toLowerCase().trim().replace(/aluminum/g,'aluminium').split(/\s+/);
  const matches=(value:string)=>words.every(word=>value.toLowerCase().includes(word));
  const results=families.filter(f=>f.materials.toLowerCase().includes(material) &&
    matches([f.title,f.summary,f.materials,...f.groups.flat()].join(' ')));
  return <section className="frame py-12 md:py-16 scroll-mt-24" id="ranges">
    <h2 className="display">Find a part or process</h2>
    <div className="flex flex-col sm:flex-row gap-3 mt-7">
      <label className="flex items-center gap-3 border border-neutral-400 rounded-lg p-4 flex-1 focus-within:ring-2 ring-accent">
        <Search size={20}/><input className="w-full min-w-0 outline-none" type="search" aria-label="Part or process" placeholder="Try impeller, shaft or laser" value={query} onChange={e=>setQuery(e.target.value)}/>
      </label>
      <select aria-label="Material" className="bg-white rounded-lg border border-neutral-400 p-4" value={material} onChange={e=>setMaterial(e.target.value)}>
        <option value="">All materials</option>
        {['Steel','Stainless steel','Iron','Aluminium','Brass','Bronze','Copper'].map(m=><option key={m} value={m.toLowerCase()}>{m}</option>)}
      </select>
    </div>
    <div className="flex justify-between my-5 text-sm"><span role="status">{results.length} of {families.length} categories</span>
      {(query||material)&&<button className="underline" onClick={()=>{setQuery('');setMaterial('')}}>Clear filters</button>}</div>
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
      {results.map(f=>{
        const Icon=icons[f.slug]||Factory;
        const match=query.trim() && f.groups.find(group=>matches(group.join(' ')));
        return <Link key={f.slug} to={'/engineering/'+f.slug} className="group border rounded-xl p-6 hover:border-black transition-colors">
          <div className="flex items-center justify-between"><Icon className="bg-accent p-2 rounded-md" size={40} strokeWidth={1.6}/><ArrowUpRight className="group-hover:translate-x-1 transition-transform"/></div>
          <h3 className="font-semibold text-xl mt-5 mb-2">{f.title}</h3>
          <p className="copy">{match ? match[1] : f.summary}</p>
        </Link>;
      })}
    </div>
    {!results.length && <p className="mb-6">No matching category. <Link className="inline-link" to={enquire(query+' '+material)}>Ask us to source this part</Link></p>}
    <Foundries/>
  </section>;
}

export default function HomePage(){
  const {category}=useParams();
  const family=families.find(f=>f.slug===category);
  return <>
    {family ? <Detail family={family}/> : <>
      <section className="bg-muted">
        <div className="frame grid lg:grid-cols-2 gap-8 lg:gap-14 items-center py-9 lg:py-14">
          <div>
            <p className="eyebrow">Engineering &amp; Metals</p>
            <h1 className="font-bold tracking-[-.045em] text-[clamp(2.4rem,4.2vw,4.7rem)] leading-[1.04] my-5">Source metal parts from India</h1>
            <p className="copy text-lg">One contact in India for European buyers. We help you select a manufacturer, manage purchasing, arrange inspections and coordinate freight to your door.</p>
            <div className="flex flex-wrap gap-5 mt-7 items-center">
              <a className="action inline-flex" href="#ranges">Explore categories <ArrowRight size={17}/></a>
              <Link className="inline-link" to={enquire()}>Send your requirements</Link>
            </div>
          </div>
          <figure><img className="w-full rounded-xl" src="/industries/engineering-range.webp" width="1536" height="1024" alt="Industrial pump, machined shaft, fasteners and welded frame"/>
            <figcaption className="mt-2 text-xs text-muted-foreground">AI illustration of example parts. Availability confirmed by enquiry.</figcaption></figure>
        </div>
      </section>
      <Finder/>
    </>}
    <Service/>
  </>;
}
