import { Compass, PenTool, Code2, Rocket } from "lucide-react";

const steps = [
  { number: "01", icon: Compass, title: "Discover", description: "We learn about your business, audience, goals, and the problem your project needs to solve." },
  { number: "02", icon: PenTool, title: "Plan & design", description: "We shape the scope, map the experience, and agree on a clear direction before development." },
  { number: "03", icon: Code2, title: "Build & refine", description: "We develop the solution, share progress, and refine the details with your feedback." },
  { number: "04", icon: Rocket, title: "Launch & support", description: "We prepare your project for launch and can continue supporting its improvement as you grow." },
];

export default function Process() {
  return (
    <section id="process" className="creto-process relative overflow-hidden bg-transparent py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-14 max-w-4xl">
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.25em] text-[#0759D6]">How we work</p>
          <h2 className="creto-display font-display text-4xl font-bold text-[#102744] sm:text-6xl">A clear path from idea to impact.</h2>
          <p className="mt-5 font-mono text-base leading-relaxed text-[#405673] sm:text-lg">
            A collaborative process keeps the work focused, transparent, and moving forward.
          </p>
        </div>

        <div className="creto-process-track grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(({ number, icon: Icon, title, description }) => (
            <article
              key={number}
              className="creto-story-panel creto-process-card relative rounded-2xl border border-[#CFDCE9] bg-white/75 p-6 sm:p-7"
            >
              <div className="mb-7 flex items-center justify-between">
                <span className="creto-step-number font-display text-5xl font-bold text-[#0759D6]">{number}</span>
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#004ACA]/30 text-[#0759D6]">
                  <Icon size={21} />
                </span>
              </div>
              <h3 className="font-display text-xl font-bold text-[#102744]">{title}</h3>
              <p className="mt-3 font-mono text-sm leading-relaxed text-[#405673]">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
