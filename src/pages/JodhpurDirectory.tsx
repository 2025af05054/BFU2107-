import { useEffect } from 'react';
import { ArrowLeft, ArrowUpRight, ExternalLink, Mail, MapPin, Phone, Search } from 'lucide-react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import suppliers from '../../data/jodhpur/profiles.json';
import categories from '../../data/jodhpur/categories.json';

const base = '/furniture/jodhpur/manufacturers';
const titleFor = (id: string) => categories.find(category => category.id === id)?.title;
const ordered = [...suppliers].sort((a,b)=>a.name.localeCompare(b.name,'en'));
const field = 'w-full mt-2 rounded-md border bg-white px-3 h-12 font-normal text-base';
const disclosure = 'Based on public company information. Listings do not imply registration with BUY FOR US or a factory audit. Confirm capabilities and terms directly before ordering.';

function Profile({supplier, back}: { supplier: typeof suppliers[number]; back:string }) {
  const p = supplier;
  const brief = '/enquiry?line=furniture&item=' + encodeURIComponent('Supplier of interest: ' + p.name + ' (Jodhpur). I am looking for ');
  return <div className="frame py-9 md:py-14">
    <Link className="inline-link mb-9" to={back}><ArrowLeft size={16}/> Jodhpur manufacturers</Link>
    <p className="eyebrow">Furniture &amp; Handicrafts · Jodhpur</p>
    <h1 className="display mt-4 break-words">{p.name}</h1>
    <div className="grid lg:grid-cols-[1.4fr_1fr] gap-8 lg:gap-16 my-8">
      <div className="min-w-0">
        <p className="text-lg copy">{p.description}</p>
        <section className="mt-6 rounded-xl border p-5">
          <h2 className="font-semibold text-xl">Product catalogue</h2>
          {p.catalogues.length > 0 ? (
            <div className="flex flex-wrap gap-2 mt-3">
              {p.catalogues.map(({label, url}) => (
                <a key={url} data-catalogue href={url} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-accent text-black hover:bg-black hover:text-white rounded-md px-4 py-3 text-sm font-semibold">
                  {label}<ExternalLink size={16} className="shrink-0" aria-hidden="true" />
                </a>
              ))}
            </div>
          ) : <p className="copy mt-2">No working public catalogue found.</p>}
          {p.email && <a className="inline-flex items-center gap-2 mt-4 text-sm underline underline-offset-4"
            href={'mailto:'+p.email+'?subject='+encodeURIComponent('Latest product catalogue request for '+p.name)}>
            <Mail size={16} aria-hidden="true" />Request catalogue by email
          </a>}
        </section>
        <h2 className="font-semibold text-xl mt-8 mb-4">Products</h2>
        <ul className="grid sm:grid-cols-2 gap-x-6">{p.products.map(item=><li key={item} className="border-t py-3 flex gap-3 items-center">
          <span className="h-2 w-2 shrink-0 bg-accent rounded-full"/>{item}</li>)}</ul>
        <h2 className="font-semibold text-xl mb-3 mt-8">Related categories</h2>
        <div className="flex flex-wrap gap-2">{p.categories.map(c=><Link key={c} className="text-sm px-3 py-2 rounded bg-muted hover:bg-accent" to={base+'?category='+c}>{titleFor(c)}</Link>)}</div>
      </div>
      <aside className="rounded-xl border overflow-hidden self-start min-w-0">
        <h2 className="bg-black text-white px-6 py-5 font-semibold text-xl">Business contact</h2>
        <div className="p-5 sm:p-6 space-y-5 [overflow-wrap:anywhere]">
          <p className="flex gap-3 items-start"><MapPin size={19} className="shrink-0 mt-0.5"/>{p.address}</p>
          {p.email ? <a className="flex gap-3 items-center underline underline-offset-4" href={'mailto:'+p.email}><Mail size={19} className="shrink-0"/>{p.email}</a> : <p>Email not confirmed</p>}
          {p.phone && <a className="flex gap-3 items-center" href={'tel:'+p.phone.replace(/[^+0-9]/g,'')}><Phone size={19} className="shrink-0"/>{p.phone}</a>}
          <a className="flex items-center gap-3 underline" href={p.website} target="_blank" rel="noopener noreferrer"><ExternalLink size={19}/>Company website</a>
          <div className="border-t pt-5">
            <Link className="action flex" to={brief}>Enquire via BUY FOR US <ArrowUpRight size={18}/></Link>
            <p className="text-sm copy mt-3">Prepare an email to our sourcing team about this manufacturer.</p>
          </div>
        </div>
      </aside>
    </div>
    <section className="border-t py-6">
      <h2 className="font-semibold">Sources and review date</h2>
      <p className="copy text-sm my-2">Reviewed {p.checked}. {disclosure}</p>
      {p.sources.map(url=><a key={url} className="block py-1 underline text-sm [overflow-wrap:anywhere]" href={url} target="_blank" rel="noopener noreferrer">{url}</a>)}
    </section>
  </div>;
}

export default function JodhpurDirectory() {
  const { id }=useParams();
  const [params,setParams]=useSearchParams();
  const query=params.get('q') || '';
  const company = ordered.find(p=>String(p.id)===id);
  useEffect(()=>{
    if(company) document.title = company.name + ' | Jodhpur manufacturers | BUY FOR US';
  },[company]);
  const category=categories.find(c=>c.id===params.get('category'));
  const suffix=params.size?'?'+params.toString():'';
  if(id){
    return company ? <Profile supplier={company} back={base+suffix}/> :
      <div className="frame section-space"><h1 className="display mb-5">Profile unavailable</h1><Link to={base} className="inline-link">View the directory</Link></div>;
  }
  const update=(key:string,value:string)=>{
    const next=new URLSearchParams(params);
    if (value) next.set(key,value); else next.delete(key);
    setParams(next,{replace:true});
  };
  const matches=ordered.filter(p=>{
    if(category && !p.categories.includes(category.id)) return false;
    const text=[p.name,p.address,...p.products,...p.categories.map(titleFor)].join(' ').toLowerCase();
    return query.toLowerCase().trim().split(/\s+/).every(word=>text.includes(word));
  });
  return <div className="frame py-10 md:py-14">
    <Link className="eyebrow" to="/furniture">Furniture &amp; Handicrafts</Link>
    <h1 className="display my-5">Jodhpur manufacturers</h1>
    <p className="copy max-w-3xl">Explore {ordered.length} companies by product or location. Each profile includes business contacts, product examples and links to the original sources.</p>
    <div className="grid md:grid-cols-2 gap-4 p-5 bg-muted rounded-xl mt-7">
      <label className="text-sm font-semibold">Search the directory
        <span className="block relative"><Search size={18} className="absolute left-3 top-4"/><input type="search" value={query} onChange={e=>update('q',e.target.value)} className={field+' pl-10'} placeholder="Company, product or area"/></span>
      </label>
      <label className="text-sm font-semibold">Product category
        <select className={field} value={category?.id || ''} onChange={e=>update('category',e.target.value)}>
          <option value="">All categories</option>
          {['Furniture','Handicrafts'].map(group=><optgroup key={group} label={group}>
            {categories.filter(c=>c.group===group).map(c=><option value={c.id} key={c.id}>{c.title} ({ordered.filter(p=>p.categories.includes(c.id)).length})</option>)}
          </optgroup>)}
        </select>
      </label>
    </div>
    {category && <section className="mt-5 border-l-4 border-accent pl-5">
      <h2 className="font-semibold">{category.title} · buying guide</h2>
      <p className="copy my-1">Ask about {category.check[0].toLowerCase()+category.check.slice(1)}.</p>
      <details className="mt-2"><summary>Subcategories and examples</summary>
        {Object.entries(category.subgroups).map(([key,values])=><p key={key} className="mt-2"><strong>{key}</strong> · {values.join(', ')}</p>)}
      </details>
    </section>}
    <div className="flex items-center justify-between py-6 gap-3">
      <p role="status" className="font-semibold">{matches.length} of {ordered.length} manufacturers</p>
      {(category||query) && <button className="inline-link" onClick={()=>setParams({})}>Clear filters</button>}
    </div>
    {!matches.length && <div className="py-8"><p>No matching company found.</p><Link className="inline-link mt-3" to="/enquiry?line=furniture">Request a supplier search</Link></div>}
    <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
      {matches.map(p=><Link key={p.id} to={base+'/'+p.id+suffix} className="flex flex-col border rounded-xl p-6 hover:border-black hover:shadow-card transition-colors min-w-0">
        <span className="text-sm font-semibold text-neutral-700 border-l-4 border-accent pl-2">{titleFor(p.categories[0])}</span>
        <h2 className="my-3 text-2xl font-semibold">{p.name}</h2>
        <p className="copy mb-5">{p.products.slice(0,5).join(' · ')}</p>
        <span className="mt-auto pt-4 border-t flex justify-between items-center font-semibold">View profile <ArrowUpRight className="bg-accent rounded-full p-1.5" size={30}/></span>
      </Link>)}
    </div>
    <p className="text-sm copy mt-7">{disclosure}</p>
  </div>;
}
