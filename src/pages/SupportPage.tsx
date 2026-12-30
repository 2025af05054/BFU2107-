import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { industries, sales } from '@/lib/industries';
import { Enquiry } from './CollectionPage';

const topics = [...industries.map(i=>({title:i.title, id:i.image, example:i.summary})),
  {title:'Other sourcing request', id:'other', example:'What would you like to source from India?'},
  {title:'Account or order support', id:'support', example:'Include a reference number if you have one. Never share passwords or payment details.'}];

export function EnquiryPage({support=false}:{support?:boolean}){
  const [query]=useSearchParams();
  const [choice,setChoice]=useState(support ? 'support' : query.get('line') === 'handicrafts' ? 'furniture' : query.get('line') || '');
  const topic=topics.find(i=>i.id===choice);
  return <section className="frame section-space">
    <p className="eyebrow">{support?'Contact':'Sourcing enquiry'}</p>
    <h1 className="display mt-4">{support?'How can we help?':'Start with a short brief'}</h1>
    <p className="copy mt-5 max-w-2xl text-lg">{support?'Contact our team about a product, an existing request or your account.':'Choose a category and prepare an email for our sourcing team. No account is required.'}</p>
    <div className="grid md:grid-cols-2 gap-6 my-9">
      <div>
        <label className="font-semibold block">What do you need?
          <select className="mt-3 block w-full rounded-md border p-3 bg-white" value={topic?.id??''} onChange={e=>setChoice(e.target.value)}>
            <option disabled value="">Choose a category</option>
            {topics.map(t=><option key={t.id} value={t.id}>{t.title}</option>)}
          </select>
        </label>
        {choice==='engineering'&&<Link className="inline-link mt-5" to="/rfq">Use a buyer account for a tracked RFQ</Link>}
      </div>
      <div className="p-6 bg-muted rounded-lg flex flex-col gap-2 items-start">
        <a className="inline-link" href={'mailto:'+sales}>{sales}</a>
        <a href="tel:+919653987673">+91 96539 87673</a>
        <p className="copy">Gurugram, India · IST (UTC+5:30)</p>
      </div>
    </div>
    {topic && <Enquiry key={topic.id} collection={topic} support={topic.id==='support'}/>}
  </section>;
}

export default function SupportPage(){ return <EnquiryPage support/>; }
