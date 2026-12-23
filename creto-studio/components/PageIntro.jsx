export default function PageIntro({ eyebrow, title, accent, description }) {
  return (
    <section className="relative overflow-hidden border-b border-[#CFDCE9] bg-transparent px-6 pb-12 pt-32 text-[#102744] sm:pb-16 sm:pt-36">
      <div aria-hidden="true" className="creto-fluid-wave absolute inset-0 pointer-events-none"/>
      <div className="relative mx-auto max-w-7xl lg:grid lg:grid-cols-[1.5fr_1fr] lg:items-end lg:gap-x-16">
        <p className="lg:col-span-2 text-xs font-bold uppercase tracking-[.24em] text-[#0759D6]">{eyebrow}</p>
        <h1 className="creto-display mt-5 max-w-4xl text-4xl font-bold leading-[1.02] tracking-[-.05em] text-balance sm:text-5xl lg:text-6xl xl:text-7xl">
          {title} <span className="text-[#0759D6]">{accent}</span>
        </h1>
        <p className="mt-6 max-w-3xl text-base leading-8 text-[#405673] sm:text-lg lg:pb-1">{description}</p>
      </div>
    </section>
  );
}
