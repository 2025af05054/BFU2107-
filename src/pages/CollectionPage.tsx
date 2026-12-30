import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowDown, ArrowUpRight, Copy, Mail } from "lucide-react";

const collections = [
  {
    path: "/furniture", image: "furniture-range", title: "Furniture & Handicrafts",
    alt: "Wooden sideboard, cane chair and table with handmade brass and carved wood accessories",
    intro: "Source solid wood and metal furniture, handmade brassware and carved home accessories from India for retail collections, hospitality projects and private labels.",
    groups: [
      ["Dining", "Tables, benches and chairs in matching finishes."],
      ["Storage", "Sideboards, cabinets and shelving with custom hardware."],
      ["Handicrafts", "Hammered brassware, carved trays, decorative vessels and tabletop accessories."],
    ],
    example: "80 mango wood sideboards, 160 × 45 × 80 cm, matte finish. Sample first, then flat-pack delivery to Rotterdam.",
  },
  {
    path: "/handicrafts", image: "handicrafts", title: "Handicrafts",
    alt: "Hammered brass bowl with carved wooden accessories",
    intro: "Develop a collection of handmade home accents from India. Start with the materials, colours and finishes your customers love.",
    groups: [
      ["Woodware", "Carved trays, turned vessels and tabletop organisers."],
      ["Metalwork", "Hammered brass bowls, candle holders and planters."],
      ["Decorative objects", "Wall accents, mirrors and coordinated gift sets."],
    ],
    example: "200 hammered brass bowls, 18 cm diameter, antique finish. Individual gift boxes with private labels, delivered to Hamburg.",
  },
  {
    path: "/furniture/jodhpur", image: "jodhpur", title: "Jodhpur furniture",
    alt: "A craftsperson fitting a wooden drawer into a cabinet",
    intro: "Explore Rajasthan’s furniture workshops for solid wood, carved details and iron frames. Tell us what you need to check before ordering.",
    groups: [
      ["Materials", "Specify timber species, source documentation and hardware."],
      ["Sample approval", "Agree on joinery, finish, tolerances and an approval sample."],
      ["Export packing", "Compare assembled and flat-pack sizes, protection and carton volume."],
    ],
    example: "50 solid wood dining tables, 180 × 90 cm. Need timber origin details, a finish sample and packed dimensions for delivery to Antwerp.",
  },
];

const mailbox = "sales@buyforus.in";
const field = "block w-full mt-2 bg-white text-base font-normal border border-stone-300 rounded-md p-3 focus:outline-offset-2";

export function Enquiry({ collection, support = false }: { collection: {title:string; example:string}; support?:boolean }) {
  const { search } = useLocation();
  const [message, setMessage] = useState(() => new URLSearchParams(search).get("item")?.slice(0, 500) ?? "");
  const initial = new URLSearchParams(search).get("request");
  const [request, setRequest] = useState(initial === "Sample" || initial === "Catalogue" ? initial : "Quotation");
  const [status, setStatus] = useState("");
  const subject = support ? collection.title : collection.title + " | " + request;
  const body = "Hello BUY FOR US,\n\n" + message.trim();
  const draft = "To: " + mailbox + "\nSubject: " + subject + "\n\n" + body;

  return (
    <form id="brief" className="scroll-mt-32 grid gap-7 md:grid-cols-2 md:gap-16 border-t border-stone-300 pt-10"
      onChange={() => setStatus("")}
      onSubmit={async event => {
        event.preventDefault();
        if (!message.trim()) {
          setStatus("Please describe your request.");
          return;
        }
        if ((event.nativeEvent as SubmitEvent).submitter?.getAttribute("value") === "copy") {
          try {
            await navigator.clipboard.writeText(draft);
            setStatus("Brief copied. Paste it into your email and send it to " + mailbox + ".");
          } catch {
            setStatus("Select and copy the text in the email preview below.");
          }
        } else {
          setStatus("Review and send in your email app. If it didn’t open, copy the brief instead.");
          window.location.href = "mailto:" + mailbox + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
        }
      }}>
      <div>
        <h2 className="font-serif text-4xl">{support ? "Support request" : "Your sourcing brief"}</h2>
        <p className="mt-4 leading-7">{support ? "Tell us what happened and include the order or request number if available." : "For a quote, include the product, specifications, quantity and destination. For a catalogue, describe your interests."}</p>
        <p className="mt-4 leading-7">Send your request through your own email app to <strong>{mailbox}</strong>. Keep confidential designs out of the first email.</p>
      </div>
      <div className="space-y-5 min-w-0">
        {!support && <label className="block font-medium">Request type
          <select className={field} value={request} onChange={e => setRequest(e.target.value)}>
            <option>Quotation</option><option>Sample</option><option>Catalogue</option>
          </select>
        </label>}
        <label className="block font-medium">{support ? "Your question" : "Project details"}
          <textarea className={field} required maxLength={500} rows={5} placeholder={collection.example}
            value={message} onChange={e => setMessage(e.target.value)} />
        </label>
        <div className="flex flex-wrap gap-3">
          <button type="submit" className="inline-flex items-center gap-2 bg-black text-white rounded-md py-3 px-5"><Mail size={18}/>Open email app</button>
          <button type="submit" value="copy" className="inline-flex items-center gap-2 border border-stone-400 rounded-md py-3 px-5"><Copy size={18}/>Copy brief</button>
        </div>
        <p role="status">{status}</p>
        <details open={status.startsWith("Select") || undefined}>
          <summary className="cursor-pointer">Email preview</summary>
          <p className="whitespace-pre-wrap break-words py-4">{draft}</p>
        </details>
      </div>
    </form>
  );
}

export default function CollectionPage() {
  const { pathname, search } = useLocation();
  const item = collections.find(c => c.path === pathname.toLowerCase().replace(/\/+$/, "")) ?? collections[0];

  return (
    <div className="bg-white">
      <div className="frame section-space">
        <section className="grid items-center gap-8 lg:grid-cols-[4fr_5fr] lg:gap-16">
          <div>
            <p className="eyebrow">{item === collections[0] ? "Wholesale sourcing" : <Link to="/furniture">Furniture &amp; Handicrafts</Link>}</p>
            <h1 className="display mt-5">{item.title}</h1>
            <p className="my-6 text-lg copy">{item.intro}</p>
            <a href="#brief" className="action inline-flex">Start an enquiry <ArrowDown size={18}/></a>
            <nav aria-label="Related collections" className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
              <Link to="/furniture/jodhpur/manufacturers" className="inline-link">Find Jodhpur manufacturers <ArrowUpRight size={16}/></Link>
              {collections.filter(c => c !== item).map(c => <Link key={c.path} to={c.path} className="inline-flex gap-1 items-center underline underline-offset-4">{c.title}<ArrowUpRight size={16}/></Link>)}
            </nav>
          </div>
          <figure>
            <img className="w-full rounded-lg" width={1536} height={1024} src={"/industries/" + item.image + ".webp"} alt={item.alt}/>
            <figcaption className="mt-2 text-xs text-stone-600">AI-generated illustration</figcaption>
          </figure>
        </section>
        <section className="my-12 lg:my-16 grid md:grid-cols-3 gap-7">
          {item.groups.map(([name, detail]) => <div key={name} className="border-t border-stone-300 pt-5">
            <h2 className="font-semibold text-2xl">{name}</h2><p className="mt-2 leading-7">{detail}</p>
          </div>)}
        </section>
        <Enquiry key={item.path + search} collection={item} />
      </div>
    </div>
  );
}
