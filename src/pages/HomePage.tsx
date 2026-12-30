import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';

export default function HomePage(){
  const {user}=useAuth();
  return <>
    <section className="bg-muted">
      <div className="frame section-space grid lg:grid-cols-2 gap-10 items-center">
        <div>
          <p className="eyebrow">Engineering & Metals</p>
          <h1 className="display my-5">Components made to your drawing</h1>
          <p className="copy text-lg">Source pumps, castings, fasteners, fabricated assemblies and CNC-machined parts from Indian manufacturers. Start with a material grade, dimensions and batch size.</p>
          <div className="mt-7 flex flex-wrap gap-5 items-center">
            <Link className="action inline-flex" to="/castings">Browse castings <ArrowRight size={16}/></Link>
            <Link className="inline-link" to="/manufacturers">Find a manufacturer</Link>
          </div>
        </div>
        <figure><img src="/industries/engineering.webp" width={1536} height={1024} className="rounded-lg" alt="Machined flange on a cast pump housing"/><figcaption className="text-xs mt-2 text-muted-foreground">AI-generated example of a pump housing</figcaption></figure>
      </div>
    </section>
    <section className="frame section-space">
      <h2 className="display">What to include in your RFQ</h2>
      <div className="my-9 grid md:grid-cols-2 gap-7">
        {[
          ['Castings','Specify the alloy, casting process, part weight and any machining or pressure test requirements.'],
          ['Pumps and valves','Share the flow, pressure, operating conditions, connection sizes and material requirements.'],
          ['Fasteners','Specify the thread, size, strength grade, surface coating and order quantity.'],
          ['Metal fabrication','Send the metal grade, thickness, bends, welding details and required surface treatment.'],
          ['Forgings','Include the steel grade, finished dimensions, heat treatment and annual demand.'],
          ['CNC machining','List critical tolerances, surface finish, batch quantity and inspection documents.'],
        ].map(([name,text])=><div className="pt-5 border-t" key={name}><h3 className="text-xl font-semibold mb-3">{name}</h3><p className="copy">{text}</p></div>)}
      </div>
      <div className="bg-muted p-6 md:p-9 rounded-xl">
        <h2 className="font-semibold text-2xl">Ready to request a quotation?</h2>
        <p className="my-3 copy">Use a buyer account to submit and track a request for quotation (RFQ). For an initial discussion, send a short enquiry without confidential drawings.</p>
        <div className="flex flex-wrap items-center gap-5"><Link className="action inline-flex" to="/rfq">{user?'Create an RFQ':'Sign in to create an RFQ'}</Link><Link className="inline-link" to="/enquiry?line=engineering">Send an enquiry</Link></div>
      </div>
    </section>
  </>;
}
