"use client";
import Image from "next/image";
import logo from "../public/logo.png";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import ScrollZoom from "./Scrollzoom";

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

export default function About() {
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], [-40, 40]);

  const philosophy = [
    {
      n: "01",
      t: "Purpose",
      d: "We believe digital products should create lasting value. The work should solve a real need today while giving your organisation a flexible foundation for what comes next.",
    },
    {
      n: "02",
      t: "Execution",
      d: "Every product we build is designed with scalability, performance, and long-term maintainability in mind — whether it's a startup MVP, an enterprise platform, or an AI-powered solution.",
    },
    {
      n: "03",
      t: "Vision",
      d: "We combine thoughtful design, modern engineering, and strategic thinking to create digital experiences that are intuitive and efficient, built to hold up years after launch.",
    },
  ];

  const principles = [
    { t: "Scalable by design", d: "Every architecture is built with future growth in mind, making expansion seamless instead of costly." },
    { t: "Quality engineering", d: "Clean code, robust testing, and maintainable systems ensure long-term reliability." },
    { t: "Human-centered design", d: "Great software isn't only functional — it feels effortless to use." },
    { t: "Partnership first", d: "We work alongside our clients as long-term partners as they grow." },
  ];

  return (
    <section ref={sectionRef} id="about" className="relative pt-28 pb-24 sm:pt-40 sm:pb-32 bg-transparent overflow-hidden">
      <motion.div
        style={{ y: bgY }}
        className="absolute w-64 h-64 sm:w-[32rem] sm:h-[32rem] rounded-full blur-3xl opacity-20 -right-24 sm:-right-40 top-10 sm:top-20 gradient-vibrant"
      />

      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        className="relative max-w-7xl mx-auto px-6"
      >
        <motion.div variants={fadeUp} className="mb-14 sm:mb-20 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div className="max-w-3xl">
            <p className="font-mono text-xs sm:text-sm tracking-[0.25em] uppercase text-[#0759D6] mb-4">Our philosophy</p>
            <h2
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-[#102744]"
            >
              Designed to grow, thrive, and multiply.
            </h2>
          </div>

          <div className="flex items-center gap-3 rounded-2xl bg-white shadow-lg px-5 py-4 w-fit shrink-0">
            <Image src={logo} alt="Creto Studio" className="w-10 h-10 object-contain" />
            <div>
              <p className="font-display text-sm sm:text-base font-bold text-[#011032] leading-tight">Creto Studio</p>
              <p className="font-mono text-xs sm:text-sm text-[#4A5C7A]">Built for long-term growth.</p>
            </div>
          </div>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-16 sm:mb-24">
          {philosophy.map((p) => (
            <ScrollZoom key={p.n} minScale={0.9}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="group relative rounded-2xl border border-[#CFDCE9] bg-[#FCFAF6] backdrop-blur-sm p-6 sm:p-8 hover:border-[#0185FA]/50 hover:bg-[#FCFAF6] transition-colors duration-300 overflow-hidden"
              >
                <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-[#0185FA] opacity-0 blur-3xl group-hover:opacity-25 transition-opacity duration-500" />

                <motion.p
                  initial={{ opacity: 0, scale: 0.7 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 200, damping: 14, delay: 0.1 }}
                  className="relative font-display text-2xl sm:text-3xl font-bold text-[#0759D6] mb-3 sm:mb-4"
                >
                  {p.n} / {p.t}
                </motion.p>
                <p className="relative font-mono text-sm sm:text-base text-[#405673] leading-relaxed">{p.d}</p>

                <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-[#0185FA] to-[#3DA3FF] group-hover:w-full transition-all duration-500 ease-out" />
              </motion.div>
            </ScrollZoom>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-8 sm:gap-12 mb-20 sm:mb-28 border-y border-[#CFDCE9] py-12 sm:py-16">
          <motion.div variants={fadeUp}>
            <p className="font-mono text-xs sm:text-sm tracking-[0.25em] uppercase text-[#0759D6] mb-3">The focus</p>
            <h3 className="font-display text-xl sm:text-2xl font-bold text-[#102744] mb-3 sm:mb-4">Our mission</h3>
            <p className="font-mono text-sm sm:text-base text-[#405673] leading-relaxed">
              To empower businesses with intelligent software that accelerates innovation, streamlines operations, and enables sustainable digital growth.
            </p>
          </motion.div>
          <motion.div variants={fadeUp}>
            <p className="font-mono text-xs sm:text-sm tracking-[0.25em] uppercase text-[#0759D6] mb-3">The horizon</p>
            <h3 className="font-display text-xl sm:text-2xl font-bold text-[#102744] mb-3 sm:mb-4">Our vision</h3>
            <p className="font-mono text-sm sm:text-base text-[#405673] leading-relaxed">
              To become a trusted technology partner for ambitious companies by building products that inspire confidence and continuous innovation.
            </p>
          </motion.div>
        </div>

        <motion.h3 variants={fadeUp} className="font-display text-2xl sm:text-3xl font-bold text-[#102744] mb-2">What drives us</motion.h3>
        <motion.p variants={fadeUp} className="font-mono text-base sm:text-lg text-[#405673] mb-8 sm:mb-10">Principles behind every product</motion.p>

        <div className="grid sm:grid-cols-2 gap-5 sm:gap-6">
          {principles.map((p) => (
            <motion.div
              key={p.t}
              variants={fadeUp}
              whileHover={{ scale: 1.015 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="group relative rounded-2xl border border-[#CFDCE9] bg-white/75 p-6 sm:p-8 pl-8 sm:pl-10 hover:bg-[#FCFAF6] hover:border-[#0185FA]/40 transition-colors duration-300 overflow-hidden"
            >
              <span className="absolute left-0 top-0 h-full w-[3px] bg-gradient-to-b from-[#0185FA] to-[#3DA3FF] scale-y-0 group-hover:scale-y-100 origin-top transition-transform duration-400 ease-out" />

              <h4 className="font-display text-lg font-bold text-[#102744] mb-2 sm:mb-3 flex items-center gap-2">
                {p.t}
                <motion.span
                  initial={{ opacity: 0, x: -6 }}
                  whileHover={{ opacity: 1, x: 0 }}
                  className="text-[#0759D6] opacity-0 group-hover:opacity-100 group-hover:translate-x-0 -translate-x-1 transition-all duration-300"
                >
                  →
                </motion.span>
              </h4>
              <p className="font-mono text-sm sm:text-base text-[#405673] leading-relaxed">{p.d}</p>
            </motion.div>
          ))}
        </div>
        <motion.section variants={fadeUp} className="mt-20 sm:mt-28 border-t border-[#CFDCE9] pt-12 sm:pt-16" aria-labelledby="freelance-talent">
          <p className="font-mono text-xs tracking-[0.25em] uppercase text-[#0759D6] mb-3">Independent collaborators</p>
          <h3 id="freelance-talent" className="font-display text-2xl sm:text-3xl font-bold text-[#102744] mb-4">Our Freelance Talent</h3>
          <p className="font-mono text-sm sm:text-base text-[#405673] max-w-2xl mb-8">We collaborate with independent professionals who bring specialised expertise and industry experience to our projects.</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[{ id: "developer-01", name: "", role: "Full Stack Developer", experience: "3 years", company: "Pagoda Labs" }].map((member) => (
              <motion.article key={member.id} whileHover={{ y: -4 }} className="rounded-2xl border border-[#CFDCE9] bg-[#FCFAF6] p-6 sm:p-8">
                {member.name && <h4 className="font-display text-xl font-bold text-[#102744] mb-2">{member.name}</h4>}
                <p className="font-display text-lg font-bold text-[#102744]">{member.role}</p>
                <p className="font-mono text-sm text-[#0759D6] mt-2">Freelance collaborator</p>
                <dl className="font-mono text-sm text-[#405673] mt-5 space-y-2">
                  <div><dt className="inline font-semibold">Experience: </dt><dd className="inline">{member.experience}</dd></div>
                  <div><dt className="inline font-semibold">Professional affiliation: </dt><dd className="inline">{member.company}</dd></div>
                </dl>
              </motion.article>
            ))}
          </div>
        </motion.section>
      </motion.div>
    </section>
  );
}