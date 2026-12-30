import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const lines = [
  {
    slug: 'engineering', name: 'Engineering & metals',
    description: 'Castings, forgings and CNC-machined parts made to your specifications.',
    links: [['Castings catalogue', '/castings'], ['Manufacturers', '/manufacturers']],
    alt: 'A cast iron pump housing with a machined steel-grey flange',
  },
  {
    slug: 'furniture', name: 'Furniture & handicrafts',
    description: 'Solid wood furniture, metalwork and handmade décor for wholesale collections.',
    links: [['Handicrafts', '/handicrafts'], ['Source from Jodhpur', '/furniture/jodhpur']],
    alt: 'A fluted wooden sideboard with a dark metal base in a sunlit room',
  },
];

export default function IndustryHome() {
  return (
    <div className="bg-[#faf9f6] text-[#162e3d]">
      <div className="mx-auto max-w-[1240px] px-5 pb-14 pt-9 md:pt-14">
        <p className="text-xs uppercase tracking-[.22em] font-bold text-[#805622]">India to Europe</p>
        <h1 className="mt-3 font-serif text-4xl tracking-tight md:text-6xl">What are you sourcing?</h1>
        <p className="mt-3 text-lg text-slate-600">Find an Indian manufacturer for your next component or collection.</p>
        <div className="mt-7 grid gap-9 md:grid-cols-2 md:gap-6">
          {lines.map(line => (
            <article key={line.slug}>
              <Link to={'/' + line.slug} className="group block focus-visible:outline-offset-4">
                <div className="overflow-hidden rounded-xl">
                  <img src={'/industries/' + line.slug + '.webp'} width={1536} height={1024} alt={line.alt}
                    className="w-full aspect-[3/2] object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105" />
                </div>
                <h2 className="mt-5 flex items-center justify-between gap-2 text-2xl font-semibold tracking-tight lg:text-3xl">
                  {line.name}<ArrowUpRight aria-hidden className="shrink-0" />
                </h2>
                <p className="mt-2 max-w-md leading-relaxed text-slate-600">{line.description}</p>
              </Link>
              <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 font-medium underline underline-offset-4">
                {line.links.map(([label, href]) => <Link key={href} to={href}>{label}</Link>)}
              </div>
            </article>
          ))}
        </div>
        <p className="mt-6 text-xs text-slate-600">AI-generated illustrations show example designs. Confirm specifications and availability with our team.</p>
        <section className="mt-10 border-t border-stone-300 pt-8">
          <h2 className="text-3xl font-serif">From enquiry to order</h2>
          <ol className="mt-6 grid gap-6 md:grid-cols-3">
            {[
              ['Share your brief', 'Include the material, quantity and destination. For furniture, add dimensions and a preferred finish.'],
              ['Review the details', 'Discuss manufacturing options, samples, lead times and packing with the sourcing team.'],
              ['Confirm your order', 'Agree on price, quality checks and shipping terms before production begins.'],
            ].map(([title, body], i) => <li key={title}>
              <h3 className="font-semibold"><span className="mr-3 text-[#805622]">0{i+1}</span>{title}</h3>
              <p className="mt-2 text-slate-600">{body}</p>
            </li>)}
          </ol>
        </section>
      </div>
    </div>
  );
}
