import { Link } from 'react-router-dom';
import { Process } from './IndustryHome';

export function HowItWorks(){
  return <>
    <div className="bg-muted"><div className="frame section-space">
      <p className="eyebrow">Buyer guide</p>
      <h1 className="display my-5">Sourcing from India</h1>
      <p className="copy max-w-2xl text-lg">Use our team for an initial sourcing enquiry or sign in to manage engineering RFQs. You can explore the catalogues and manufacturer profiles before registering.</p>
      <Link className="action inline-flex mt-6" to="/enquiry">Start an enquiry</Link>
    </div></div>
    <Process/>
    <section className="frame pb-16">
      <h2 className="display mb-6">Questions before you buy</h2>
      {[
        ['What does a quote include?', 'Ask for unit price, tooling or sample charges, currency, validity, minimum quantity, production time and delivery terms. Confirm which freight, insurance, customs and tax costs are included.'],
        ['Can I order a sample first?', 'Choose Sample on the furniture or handicrafts page. For engineering, describe your first-article inspection requirements. Availability, charges and sample freight depend on the manufacturer.'],
        ['How are suppliers assessed?', 'Our foundry directory summarises research on materials, processes and export experience. Request current certificates, references and inspection evidence for your specific order. A directory listing alone does not establish compliance.'],
        ['How long will my order take?', 'Production dates depend on tooling, materials and sample approval. Include your delivery city and required date so the supplier can quote production and transit time separately.'],
        ['Do I need an account?', 'Email enquiries are open to everyone. Sign in as a buyer to use the RFQ basket, follow quotations and track orders. Email enquiries stay in your mailbox.'],
      ].map(([q,a])=><details key={q} className="border-t py-5"><summary className="text-lg cursor-pointer font-medium">{q}</summary><p className="copy mt-3 max-w-3xl">{a}</p></details>)}
      <Link className="inline-link mt-6" to="/support">Ask another question</Link>
    </section>
  </>;
}

export default function AboutPage(){
  return <div className="frame section-space">
    <section className="grid lg:grid-cols-2 items-center gap-10">
      <div><p className="eyebrow">About BUY FOR US</p><h1 className="display my-6">Based in India.<br/>Built for buyers.</h1>
        <p className="copy text-lg">We help European procurement teams, importers and retail brands find Indian manufacturers and turn an idea or technical specification into a request a supplier can quote.</p>
        <p className="copy my-5">Our work starts with the details that matter for your product. For a pump housing, that might be an alloy and a tolerance. For a sideboard, it could be a finish sample and the packed size.</p>
        <Link to="/how-it-works" className="inline-link">See our sourcing process</Link>
      </div>
      <figure><img className="rounded-xl" src="/industries/gurugram-office.jpg" alt="Steel flange and impeller beside wood samples and brassware in an Indian sourcing office" width="1536" height="1024"/><figcaption className="mt-2 text-xs text-muted-foreground">AI-generated illustration of a sourcing office in Gurugram</figcaption></figure>
    </section>
    <section className="grid md:grid-cols-2 mt-14 gap-6">
      {[
        ['For European buyers','Share a brief, discuss supplier options and review sample, price and delivery requirements.','Start sourcing','/enquiry'],
        ['For Indian manufacturers','Create a supplier account to manage your portfolio, respond to RFQs and follow orders.','Supplier registration','/auth?join=supplier'],
      ].map(([title,body,label,to])=><div key={title} className="bg-muted p-8 rounded-lg"><h2 className="text-2xl font-semibold">{title}</h2><p className="copy my-4">{body}</p><Link className="inline-link" to={to}>{label}</Link></div>)}
    </section>
  </div>;
}
