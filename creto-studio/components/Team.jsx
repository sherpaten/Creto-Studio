"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";

const fadeUp = { hidden: { opacity: 0, y: 28 }, show: { opacity: 1, y: 0, transition: { duration: .6, ease: "easeOut" } } };
const stagger = { hidden: {}, show: { transition: { staggerChildren: .12 } } };

const members = [
  { name: "Tenzing Norkay Sherpa", role: "CEO, Founder & Lead Developer", bio: "Leads the studio's direction and brings business goals, product thinking and software engineering together.", photo: "/Tenzing.png" },
  { name: "Dawa Theeng", role: "Co-Founder & Creative Director", bio: "Guides creative direction and shapes clear visual identities and thoughtful digital experiences.", photo: "/Dawa.jpeg" },
  { name: "Pemba Gelu Sherpa", role: "Chief Technology Officer", bio: "Oversees technical direction and helps deliver reliable, maintainable digital solutions.", photo: "/Pemba.jpeg" },
];

export default function Team() {
  const reducedMotion = useReducedMotion();
  const entrance = reducedMotion ? { hidden: { opacity: 1 }, show: { opacity: 1 } } : fadeUp;
  return (
    <section id="team" className="relative scroll-mt-24 overflow-hidden bg-transparent py-24 sm:py-32">
      <div className="pointer-events-none absolute -top-24 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-[#0759D6]/15 blur-[110px]" />
      <motion.div variants={stagger} initial={reducedMotion ? false : "hidden"} whileInView="show" viewport={{ once: true, amount: .15 }} className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-12 max-w-4xl sm:mb-16">
          <motion.p variants={entrance} className="mb-4 text-xs font-bold uppercase tracking-[.24em] text-[#0759D6]">The people behind the work</motion.p>
          <motion.h2 variants={entrance} className="mb-5 text-3xl font-bold tracking-tight text-[#102744] sm:text-5xl">Meet the people behind Creto.</motion.h2>
          <motion.p variants={entrance} className="max-w-2xl text-base leading-8 text-[#405673] sm:text-lg">Our leadership team brings together creative direction, technology, business operations and marketing. Different perspectives help us approach each project with care, clarity and a shared focus on the people it serves.</motion.p>
        </div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-8">
          {members.map((m) => (
            <motion.article key={m.name} variants={entrance} className="group overflow-hidden rounded-2xl border border-[#CFDCE9] bg-[#FCFAF6] shadow-sm transition duration-300 motion-safe:hover:-translate-y-1 hover:border-[#278FEA]/50">
              <div className="relative aspect-[4/5] overflow-hidden bg-[#FCFAF6]">
                <Image src={m.photo} alt={m.name} width={640} height={800} sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 25vw" quality={78} loading="lazy" className="h-full w-full object-cover object-[center_15%] grayscale transition duration-700 motion-safe:group-hover:scale-[1.04] group-hover:grayscale-0" />
              </div>
              <div className="p-5 sm:p-6">
                <h3 className="text-base font-bold leading-snug text-[#102744] sm:text-lg">{m.name}</h3>
                <p className="mb-3 mt-2 text-xs font-semibold leading-relaxed text-[#0759D6] sm:text-sm">{m.role}</p>
                <p className="text-sm leading-7 text-[#405673]">{m.bio}</p>
              </div>
            </motion.article>
          ))}
        </div>
        <motion.section variants={stagger} initial={reducedMotion ? false : "hidden"} whileInView="show" viewport={{ once: true, amount: .15 }} className="mt-20 sm:mt-28 border-t border-[#CFDCE9] pt-12 sm:pt-16" aria-labelledby="freelance-talent">
          <motion.p variants={entrance} className="text-xs font-bold tracking-[0.25em] uppercase text-[#0759D6] mb-3">Independent collaborators</motion.p>
          <motion.h3 variants={entrance} id="freelance-talent" className="font-display text-2xl sm:text-3xl font-bold text-[#102744] mb-4">Our Freelance Talent</motion.h3>
          <motion.p variants={entrance} className="text-sm sm:text-base text-[#405673] max-w-2xl mb-8">We collaborate with independent professionals who bring specialised expertise and industry experience to our projects.</motion.p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[{ id: "developer-01", name: "Naruto Rai", role: "Full Stack Developer", experience: "3 years", company: "Pagoda Labs", photo: "/freelancer.jpeg" }].map((member) => (
              <motion.article key={member.id} variants={entrance} className="group overflow-hidden rounded-2xl border border-[#CFDCE9] bg-[#FCFAF6] shadow-sm transition duration-300 motion-safe:hover:-translate-y-1 hover:border-[#278FEA]/50">
                <div className="relative aspect-[4/5] overflow-hidden bg-[#FCFAF6]">
                  <Image src={member.photo} alt={member.name || member.role} fill sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 25vw" quality={78} className="object-cover object-[center_25%] grayscale transition duration-700 motion-safe:group-hover:scale-[1.04] group-hover:grayscale-0" />
                </div>
                <div className="p-5 sm:p-6">
                {member.name && <h4 className="font-display text-xl font-bold text-[#102744] mb-2">{member.name}</h4>}
                <p className="font-display text-lg font-bold text-[#102744]">{member.role}</p>
                <p className="text-sm text-[#0759D6] mt-2">Freelance collaborator</p>
                <dl className="font-mono text-sm text-[#405673] mt-5 space-y-2">
                  <div><dt className="inline font-semibold">Experience: </dt><dd className="inline">{member.experience}</dd></div>
                  <div><dt className="inline font-semibold">Previously worked at: </dt><dd className="inline">{member.company}</dd></div>
                </dl>
                </div>
              </motion.article>
            ))}
          </div>
        </motion.section>
      </motion.div>
    </section>
  );
}
