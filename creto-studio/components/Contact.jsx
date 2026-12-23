"use client";
import Image from "next/image";
import Link from "next/link";
import SectionDivider from "@/components/SectionDivider";
import { useState, useEffect, useRef } from "react";
import { markets } from "@/lib/packages";
import { serviceOptions, timelines, budgets, needs, trackLeadEvent } from "@/lib/leadOptions";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Loader2, User, Mail, Briefcase, MessageSquare, Zap, Award, Lock, Send, ChevronDown, ClipboardList, MessagesSquare, Rocket, Globe2 } from "lucide-react";

const fadeUp = { hidden: { opacity: 0, y: 28 }, show: { opacity: 1, y: 0, transition: { duration: .6, ease: "easeOut" } } };
const stagger = { hidden: {}, show: { transition: { staggerChildren: .12 } } };

const steps = [
  { icon: MessagesSquare, number: "01", title: "Tell us about it", description: "Share your idea, goals, budget range and timeline. A rough outline is absolutely fine." },
  { icon: ClipboardList, number: "02", title: "Explore the right approach", description: "We’ll review your enquiry and discuss a practical scope, priorities and next steps." },
  { icon: Rocket, number: "03", title: "Plan the project", description: "Once the direction is clear, we can agree on deliverables, schedule and how to move forward." },
];

export default function Contact() {
 const [form,setForm]=useState({name:"",email:"",capability:"",country:"",business_location:"",message:""});
 const [status,setStatus]=useState("idle");
 const [packageContext,setPackageContext]=useState("");
 const inFlight=useRef(false);

 useEffect(()=>{
  const params=new URLSearchParams(window.location.search);
  const service=params.get("service");
  const timeline=params.get("timeline");
  const budget=params.get("budget");
  const selectedNeeds=[...new Set(params.getAll("need").filter(need=>needs.includes(need)))];
  const selectedService=Object.hasOwn(serviceOptions,service||"")?serviceOptions[service]:"";
  const brief=[timelines.includes(timeline)?"Timeline: "+timeline:"",budgets.includes(budget)?"Budget: "+budget:"",selectedNeeds.length?"Additional requirements: "+selectedNeeds.join(", "):""].filter(Boolean).join("\n");
  if(selectedService||brief){
   // eslint-disable-next-line react-hooks/set-state-in-effect -- Restore non-personal brief options from the enquiry URL.
   setForm(current=>({...current,capability:selectedService||current.capability,message:brief?brief+"\n\nProject details: ":current.message}));
  }
  const selected=params.get("package");
  const market=params.get("market");
  if(market!=="nepal"&&market!=="international")return;
  const region=markets[market];
  const item=region.packages.find(p=>p.name===selected);
  if(!item)return;
  // Use the published package catalogue, never a price supplied in the URL.
  const context=[item.name,region.label+" market",region.currency+" "+item.price,item.unit,...(item.breakdown || []).map(part=>part.label+": "+region.currency+" "+part.amount)].join(" · ");
  // eslint-disable-next-line react-hooks/set-state-in-effect -- Read the package query after hydration.
  setPackageContext(context);
  const capability=item.id==="starter-website"||item.id==="business-website"?"Web Development":item.id==="social-media"?"Social Media Management":item.id==="video-content"?"Video Editing & Content Creation":"SEO & Digital Marketing";
  setForm(current=>({...current,capability}));
 },[]);

 const handleSubmit=async e=>{
  e.preventDefault();
  if(inFlight.current)return;
  const element=e.currentTarget;
  if(!element.reportValidity())return;
  const formData=new FormData(element);
  for(const name of ["name","email","country","message"]){
   const value=String(formData.get(name)||"").trim();
   if(!value){element.elements.namedItem(name)?.focus();setStatus("invalid");return;}
   formData.set(name,value);
  }
  if(formData.get("botcheck"))return;
  inFlight.current=true;
  setStatus("sending");
  formData.append("access_key","ec609227-9290-48a0-8436-fa5f358ea7d7");
  try{
   const response=await fetch("https://api.web3forms.com/submit",{method:"POST",body:formData,signal:AbortSignal.timeout(20000)});
   const data=await response.json();
   if(!response.ok||!data.success)throw new Error("Submission not confirmed");
   setStatus("sent");
   trackLeadEvent("project_enquiry_success");
   setForm({name:"",email:"",capability:"",country:"",business_location:"",message:""});
  }catch{
   setStatus("error");
  }finally{
   inFlight.current=false;
  }
 };

 const onEdit=()=>{if(status==="sent"||status==="error"||status==="invalid")setStatus("idle");};

 const inputClass="w-full rounded-xl border border-[#CFDCE9] bg-[#FCFAF6] p-4 pl-12 text-[#405673] placeholder-slate-500 outline-none transition focus:border-[#248FEA] focus:ring-2 focus:ring-[#0878E8]/25 disabled:opacity-50";

 return <section id="contact" className="relative overflow-hidden bg-transparent py-24 sm:py-32">
  <div className="pointer-events-none absolute -left-40 top-1/4 h-96 w-96 rounded-full bg-[#0759D6]/15 blur-[110px]"/>
  <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{once:true}} className="relative mx-auto max-w-7xl px-6">
   <div className="relative mb-16 overflow-hidden rounded-3xl border border-[#CFDCE9] px-6 py-16 text-center sm:px-10"><div aria-hidden="true" className="creto-fluid-wave absolute inset-0"/><div className="relative">
    <span className="mb-6 inline-block rounded-full border border-[#2A9EFF]/25 bg-[#0878E8]/10 px-4 py-1.5 text-xs uppercase tracking-[.2em] text-[#0759D6]">Let&apos;s talk about your next project</span>
    <h2 className="mx-auto mb-5 max-w-3xl text-4xl font-bold leading-tight text-[#102744] sm:text-5xl lg:text-6xl">Good work starts with a conversation.</h2>
    <p className="mx-auto max-w-2xl text-base leading-relaxed text-[#405673] sm:text-lg">Whether you have a detailed brief or just an early idea, tell us what you’re looking to create. We’ll help you find a clear and practical way forward.</p>
   </div></div>

   <div className="grid items-start gap-12 lg:grid-cols-[.85fr_1.15fr] lg:gap-16">
    <motion.div variants={fadeUp}>
     <h2 className="mb-4 text-2xl font-bold text-[#102744] sm:text-3xl">Let’s build something meaningful.</h2>
     <p className="mb-8 max-w-md leading-relaxed text-[#405673]">Get in touch about a new project, an existing website, a digital challenge or a potential collaboration. We’re happy to hear what you have in mind.</p><div className="mb-6 overflow-hidden rounded-2xl border border-[#CFDCE9]"><Image width={900} height={600} sizes="(max-width: 768px) 100vw, 50vw" quality={72}  src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1000&q=80" alt="Welcoming creative workspace with desk and natural light" loading="lazy" className="h-52 w-full object-cover"/></div>
     <div className="mb-5 flex items-center gap-4 rounded-2xl border border-[#CFDCE9] bg-[#FCFAF6] p-6"><div className="rounded-xl bg-[#0878E8] p-3 text-white"><Mail size={22}/></div><div><p className="text-[10px] font-bold uppercase tracking-widest text-[#405673]">Email</p><a href="mailto:info@cretostudio.com" className="break-all text-lg font-bold text-[#102744] hover:text-[#0759D6]">info@cretostudio.com</a><p className="mt-1 text-xs text-[#405673]">For project enquiries and general questions</p></div></div>
     <div className="rounded-2xl border border-[#CFDCE9] bg-[#FCFAF6] p-5"><p className="mb-1 text-[10px] font-bold uppercase tracking-widest text-[#405673]">Business phone</p><a href="tel:+9779747457986" className="text-sm font-semibold text-[#405673] hover:text-[#0759D6]">+977 974-745-7986</a></div>
     <div className="mt-8 grid grid-cols-1 gap-3 min-[360px]:grid-cols-3">{[{icon:Zap,text:"Clear communication"},{icon:Award,text:"Dedicated support"},{icon:Lock,text:"Enquiry support"}].map(({icon:Icon,text})=><div key={text} className="rounded-xl border border-[#CFDCE9] bg-white/75 p-3 text-center"><Icon className="mx-auto mb-2 text-[#0759D6]" size={19}/><span className="text-[10px] font-medium text-[#405673]">{text}</span></div>)}</div>
     <div className="mt-8 rounded-2xl border border-[#248FEA]/20 bg-[#0878E8]/[.06] p-6">
      <div className="mb-3 flex items-center gap-2 text-[#0759D6]"><Globe2 size={18}/><span className="text-xs font-bold uppercase tracking-widest">What can we help with?</span></div>
      <p className="text-sm leading-relaxed text-[#405673]">Website and e-commerce development, mobile apps, UI/UX design, AI and software solutions, SEO and digital marketing, social media management, and content creation.</p>
     </div>
    </motion.div>

    <motion.form id="project-enquiry" variants={fadeUp} onSubmit={handleSubmit} onChange={onEdit} aria-busy={status==="sending"} className="creto-enquiry-panel rounded-3xl border border-[#CFDCE9] bg-[#FCFAF6] p-6 shadow-sm sm:p-10">
     <div className="creto-enquiry-header mb-8"><div className="flex items-center justify-between gap-4"><span className="creto-eyebrow">CRETO / PROJECT BRIEF</span><span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#79CFFF]/30 bg-[#0878E8]/15 text-[#0759D6]"><Send size={18} aria-hidden="true"/></span></div><h2 className="creto-display mt-5 text-3xl font-bold text-[#102744] sm:text-4xl">Let’s make it happen.</h2><p className="mt-3 text-sm leading-7 text-[#405673]">Share a few details about your project. We’ll use your enquiry to understand your goals and discuss a suitable next step.</p></div>
     {packageContext&&<div className="mb-6 rounded-xl border border-[#248FEA]/30 bg-[#0878E8]/10 p-4"><p className="text-[10px] font-bold uppercase tracking-widest text-[#0759D6]">Package enquiry</p><p className="mt-1 text-sm font-semibold text-[#102744]">{packageContext}</p><input type="hidden" name="selected_package" value={packageContext}/></div>}
     <div className="mb-6 grid gap-5 md:grid-cols-2"><div className="relative"><User className="absolute left-4 top-[calc(50%+8px)] h-5 w-5 -translate-y-1/2 text-[#405673]"/><label htmlFor="contact-name" className="mb-1 block text-xs font-semibold text-[#405673]">Your name</label><input id="contact-name" type="text" name="name" autoComplete="name" maxLength={120} placeholder="Your Name" required className={inputClass} value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/></div><div className="relative"><Mail className="absolute left-4 top-[calc(50%+8px)] h-5 w-5 -translate-y-1/2 text-[#405673]"/><label htmlFor="contact-email" className="mb-1 block text-xs font-semibold text-[#405673]">Your email</label><input id="contact-email" type="email" name="email" autoComplete="email" maxLength={254} placeholder="Your Email" required className={inputClass} value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/></div></div>
     <div className="relative mb-6"><Briefcase className="absolute left-4 top-[calc(50%+8px)] h-5 w-5 -translate-y-1/2 text-[#405673]"/><label htmlFor="contact-capability" className="mb-1 block text-xs font-semibold text-[#405673]">Service</label><select id="contact-capability" name="capability" required className={`${inputClass} appearance-none`} value={form.capability} onChange={e=>setForm({...form,capability:e.target.value})}><option value="">Choose a service channel...</option><option value="Web Development">Web Development</option><option value="Mobile App Development">Mobile App Development</option><option value="E-Commerce Solutions">E-Commerce Solutions</option><option value="UI/UX Design">UI/UX Design</option><option value="AI & Software Solutions">AI & Software Solutions</option><option value="Brand Identity">Brand Identity</option><option value="SEO & Digital Marketing">SEO & Digital Marketing</option><option value="Social Media Management">Social Media Management</option><option value="Video Editing & Content Creation">Video Editing & Content Creation</option></select><ChevronDown className="pointer-events-none absolute right-4 top-[calc(50%+8px)] -translate-y-1/2 text-[#405673]" size={20}/></div>
     <div className="mb-6 grid gap-5 md:grid-cols-2"><div><label htmlFor="contact-country" className="mb-2 block text-xs font-semibold text-[#405673]">Country of business</label><input id="contact-country" type="text" name="country" maxLength={100} autoComplete="country-name" placeholder="e.g. Nepal, United States" required className={inputClass.replace("p-4 pl-12","p-4")} value={form.country} onChange={e=>setForm({...form,country:e.target.value})}/></div><div><label htmlFor="contact-location" className="mb-2 block text-xs font-semibold text-[#405673]">Business location (optional)</label><input id="contact-location" type="text" name="business_location" maxLength={160} autoComplete="address-level2" placeholder="City / region" className={inputClass.replace("p-4 pl-12","p-4")} value={form.business_location} onChange={e=>setForm({...form,business_location:e.target.value})}/></div></div>
     <div className="relative mb-8"><MessageSquare className="absolute left-4 top-11 h-5 w-5 text-[#405673]"/><label htmlFor="contact-message" className="mb-1 block text-xs font-semibold text-[#405673]">Project message</label><textarea id="contact-message" name="message" maxLength={4000} placeholder="Tell us about your project, goals, budget range and timeline..." rows="5" required className={`${inputClass} resize-none pt-4`} value={form.message} onChange={e=>setForm({...form,message:e.target.value})}/></div>
     <p className="mb-4 text-xs leading-6 text-[#405673]">We use your details to respond to your enquiry. Please read our <Link href="/policies/privacy" className="font-semibold text-[#0759D6] underline">Privacy Policy</Link> before submitting.</p><input type="checkbox" name="botcheck" hidden tabIndex={-1} autoComplete="off"/><button type="submit" disabled={status==="sending"||status==="sent"} className="creto-primary-button flex min-h-14 w-full items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-[#0759D6] to-[#0878E8] py-4 font-bold text-white transition hover:shadow-sm disabled:bg-slate-700"><AnimatePresence mode="wait">{(status==="idle"||status==="invalid")&&<><Send size={18}/> SEND ENQUIRY</>}{status==="sending"&&<><Loader2 className="animate-spin" size={18}/> SENDING...</>}{status==="sent"&&<><Check size={18}/> MESSAGE SENT</>}{status==="error"&&<span>ERROR - TRY AGAIN</span>}</AnimatePresence></button>
     <p role="status" aria-live="polite" className={status==="idle"?"sr-only":"mt-4 rounded-xl border border-[#79CFFF]/25 bg-[#0878E8]/10 p-3 text-sm leading-6 text-[#405673]"}>{status==="sent"?"Your enquiry was submitted successfully.":status==="error"?"Submission could not be confirmed. Please retry or email us directly.":status==="invalid"?"Please complete all required fields.":status==="sending"?"Submitting your enquiry.":""}</p>
     <p className="mt-4 text-center text-xs leading-relaxed text-[#405673]">Your enquiry is processed through Web3Forms so we can respond to you. Please do not include passwords or sensitive information.</p>
    </motion.form>
   </div>

   <div className="mt-12"><SectionDivider variant="ribbon" /></div>
   <motion.div variants={fadeUp} className="mt-12">
    <div className="mb-8 max-w-4xl"><span className="mb-3 inline-block text-xs font-bold uppercase tracking-[.2em] text-[#0759D6]">Ideas into experiences</span><h2 className="text-3xl font-bold text-[#102744] sm:text-4xl">Creative thinking. Thoughtful technology.</h2><p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#405673]">From the first conversation to the finished experience, we bring design, development and digital strategy together.</p></div>
    <div className="grid gap-5 md:grid-cols-3">
     <div className="group relative min-h-[250px] overflow-hidden rounded-2xl border border-[#CFDCE9] bg-[#FCFAF6]"><Image fill sizes="(max-width: 768px) 100vw, 50vw" quality={72}  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=80" alt="Creative team collaborating around a table" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-700 motion-safe:group-hover:scale-105"/><div className="absolute inset-0 bg-gradient-to-t from-[#07111F] via-[#07111F]/25 to-transparent"/><div className="absolute bottom-0 p-6"><p className="text-xs font-bold uppercase tracking-[.18em] text-[#9DDEFF]">Collaboration</p><h3 className="mt-2 text-xl font-bold text-white">Good ideas grow together.</h3></div></div>
     <div className="group relative min-h-[250px] overflow-hidden rounded-2xl border border-[#CFDCE9] bg-[#FCFAF6]"><Image fill sizes="(max-width: 768px) 100vw, 50vw" quality={72}  src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80" alt="Developer working at a computer in a modern workspace" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-700 motion-safe:group-hover:scale-105"/><div className="absolute inset-0 bg-gradient-to-t from-[#07111F] via-[#07111F]/25 to-transparent"/><div className="absolute bottom-0 p-6"><p className="text-xs font-bold uppercase tracking-[.18em] text-[#9DDEFF]">Development</p><h3 className="mt-2 text-xl font-bold text-white">Built with purpose.</h3></div></div>
     <div className="group relative min-h-[250px] overflow-hidden rounded-2xl border border-[#CFDCE9] bg-[#FCFAF6]"><Image fill sizes="(max-width: 768px) 100vw, 50vw" quality={72}  src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80" alt="Close-up of modern digital technology components" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-700 motion-safe:group-hover:scale-105"/><div className="absolute inset-0 bg-gradient-to-t from-[#07111F] via-[#07111F]/25 to-transparent"/><div className="absolute bottom-0 p-6"><p className="text-xs font-bold uppercase tracking-[.18em] text-[#9DDEFF]">Technology</p><h3 className="mt-2 text-xl font-bold text-white">Ready for what’s next.</h3></div></div>
    </div>
   </motion.div>

   <div className="mt-12"><SectionDivider variant="particles" /></div>
   <motion.div variants={fadeUp} className="mt-12">
    <div className="mb-10 max-w-4xl"><span className="mb-3 inline-block text-xs font-bold uppercase tracking-[.2em] text-[#0759D6]">A straightforward process</span><h2 className="text-3xl font-bold text-[#102744] sm:text-4xl">From first message to next steps.</h2><p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#405673]">A good project begins with understanding what you need. Here’s what happens after you get in touch.</p></div>
    <div className="grid gap-5 md:grid-cols-3">{steps.map(({icon:Icon,number,title,description})=><div key={number} className="overflow-hidden rounded-2xl border border-[#CFDCE9] bg-[#FCFAF6]"><Image width={900} height={600} sizes="(max-width: 768px) 100vw, 50vw" quality={72}  src={number==="01"?"https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=900&q=80":number==="02"?"https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=900&q=80":"https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=900&q=80"} alt={number==="01"?"Team discussing a new project":number==="02"?"Planning project strategy and priorities":"Team collaborating on a digital project"} loading="lazy" className="h-44 w-full object-cover"/><div className="p-7"><div className="mb-6 flex items-center justify-between"><div className="rounded-xl bg-[#0878E8]/15 p-3 text-[#0759D6]"><Icon size={22}/></div><span className="text-sm font-bold tracking-widest text-slate-600">{number}</span></div><h3 className="mb-3 text-lg font-bold text-[#102744]">{title}</h3><p className="text-sm leading-relaxed text-[#405673]">{description}</p></div></div>)}</div>
   </motion.div>

   <div className="mt-12"><SectionDivider variant="metal" /></div>
   <motion.div variants={fadeUp} className="mt-12 grid gap-10 rounded-3xl border border-[#CFDCE9] bg-[#FCFAF6] p-7 sm:p-10 lg:grid-cols-2 lg:gap-16">
    <div><div className="mb-6 overflow-hidden rounded-2xl border border-[#CFDCE9]"><Image width={900} height={600} sizes="(max-width: 768px) 100vw, 50vw" quality={72}  src="https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1100&q=80" alt="Creative team reviewing project ideas and notes" loading="lazy" className="h-48 w-full object-cover"/></div><span className="mb-3 inline-block text-xs font-bold uppercase tracking-[.2em] text-[#0759D6]">Make your enquiry easier</span><h2 className="mb-4 text-2xl font-bold text-[#102744] sm:text-3xl">What should you include?</h2><p className="mb-6 text-sm leading-relaxed text-[#405673]">You don’t need a finished brief. A few details will help us understand your needs and give you a more useful response.</p><ul className="space-y-3 text-sm text-[#405673]">{["What you want to build, improve or promote","Who the project is for and what you want to achieve","Any useful examples, websites or design references","Your preferred budget range and target timeline"].map(item=><li key={item} className="flex gap-3"><Check size={17} className="mt-0.5 shrink-0 text-[#0759D6]"/><span>{item}</span></li>)}</ul></div>
    <div><div className="mb-6 overflow-hidden rounded-2xl border border-[#CFDCE9]"><Image width={900} height={600} sizes="(max-width: 768px) 100vw, 50vw" quality={72}  src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1100&q=80" alt="Modern office interior with collaborative work tables" loading="lazy" className="h-48 w-full object-cover"/></div><span className="mb-3 inline-block text-xs font-bold uppercase tracking-[.2em] text-[#0759D6]">A few helpful answers</span><h2 className="mb-5 text-2xl font-bold text-[#102744] sm:text-3xl">Frequently asked questions</h2><div className="space-y-3">
     <details className="group rounded-xl border border-[#CFDCE9] bg-[#FCFAF6] p-4"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-[#102744]">Do I need a complete project brief?<ChevronDown size={18} className="shrink-0 text-[#405673] transition group-open:rotate-180"/></summary><p className="pt-3 text-sm leading-relaxed text-[#405673]">No. Start with the idea or challenge you have. We can help clarify the requirements during the initial discussion.</p></details>
     <details className="group rounded-xl border border-[#CFDCE9] bg-[#FCFAF6] p-4"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-[#102744]">Can I enquire about more than one service?<ChevronDown size={18} className="shrink-0 text-[#405673] transition group-open:rotate-180"/></summary><p className="pt-3 text-sm leading-relaxed text-[#405673]">Yes. Select the closest service in the form and mention any additional requirements in your message.</p></details>
     <details className="group rounded-xl border border-[#CFDCE9] bg-[#FCFAF6] p-4"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-[#102744]">Do you work with businesses outside Nepal?<ChevronDown size={18} className="shrink-0 text-[#405673] transition group-open:rotate-180"/></summary><p className="pt-3 text-sm leading-relaxed text-[#405673]">You can send an enquiry from your country using the form. Include your location and preferred way of working so we can understand your requirements.</p></details>
     <details className="group rounded-xl border border-[#CFDCE9] bg-[#FCFAF6] p-4"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-[#102744]">How will you contact me?<ChevronDown size={18} className="shrink-0 text-[#405673] transition group-open:rotate-180"/></summary><p className="pt-3 text-sm leading-relaxed text-[#405673]">We’ll use the email address you provide in the enquiry form to follow up about your project.</p></details>
    </div></div>
   </motion.div>

   <div className="relative mt-16 overflow-hidden rounded-3xl border border-[#CFDCE9] px-6 py-14 text-center"><Image fill sizes="(max-width: 768px) 100vw, 50vw" quality={72}  src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1600&q=80" alt="Warm, modern creative studio workspace" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-25"/><div className="absolute inset-0 bg-[#FCFAF6]"/><div className="relative"><h2 className="mb-3 text-2xl font-bold text-[#102744] sm:text-3xl">Have an idea? Let’s talk.</h2><p className="mb-6 text-sm text-[#405673]">The first step is simply telling us what you have in mind.</p><a href="mailto:info@cretostudio.com" className="inline-flex items-center gap-2 rounded-xl border border-[#248FEA]/40 px-6 py-3 text-sm font-semibold text-[#0759D6] transition hover:bg-[#0878E8]/10">Email Creto Studio <Send size={16}/></a></div></div>
  </motion.div>
 </section>;
}
