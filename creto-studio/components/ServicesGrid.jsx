import Link from "next/link";
import { ArrowUpRight, Code2, ShoppingCart, Smartphone } from "lucide-react";

const services = [
  { slug: "web-development", icon: Code2, title: "Web Development", desc: "Responsive business websites and custom web applications built around your goals." },
  { slug: "mobile-app-development", icon: Smartphone, title: "Mobile App Development", desc: "Thoughtful iOS, Android and cross-platform experiences that keep customers connected." },
  { slug: "ecommerce", icon: ShoppingCart, title: "E-commerce Solutions", desc: "Online stores, product discovery, payments and ordering workflows." },
];

export default function ServicesGrid() {
  return <section id="services" className="relative overflow-hidden bg-transparent py-16 sm:py-24">
    <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
      <div className="mb-8 max-w-3xl">
        <p className="mb-3 text-xs font-bold uppercase tracking-[.25em] text-[#0759D6]">What we do</p>
        <h2 className="creto-display text-3xl font-bold leading-tight text-[#102744] sm:text-5xl">One partner for your next digital move.</h2>
        <p className="mt-4 text-base leading-7 text-[#405673]">Strategy, design, engineering and digital growth — connected around your business needs.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {services.map(({slug,icon:Icon,title,desc},index)=><article key={slug} data-creto-home-service className={`creto-compact-card creto-premium-card group flex flex-col rounded-2xl border p-6 sm:p-8 ${index===0 ? "md:col-span-2 lg:col-span-2" : ""}`}>
          <div className="flex items-center justify-between"><span className="creto-compact-icon"><Icon size={25} aria-hidden="true"/></span><span className="text-xs font-medium text-[#0759D6]">0{index+1} / SERVICE</span></div>
          <h3 className="mt-8 text-xl sm:text-2xl font-bold text-[#102744]">{title}</h3>
          <p className="mt-2 flex-1 text-sm leading-6 text-[#405673]">{desc}</p>
          <Link href={`/services/${slug}`} aria-label={`Read more about ${title}`} className="creto-read-link mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#0759D6]">Read more <ArrowUpRight size={16} aria-hidden="true" className="motion-safe:transition-transform motion-safe:group-hover:translate-x-1 motion-safe:group-hover:-translate-y-1"/></Link>
        </article>)}
      </div>
      <div className="mt-8 text-center"><Link href="/services" className="creto-primary-button inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#0759D6] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#0878E8]">View all services <ArrowUpRight size={16} aria-hidden="true"/></Link></div>
    </div>
  </section>;
}
