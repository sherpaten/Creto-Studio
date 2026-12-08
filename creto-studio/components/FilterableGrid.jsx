"use client";
import { useState } from "react";
export default function FilterableGrid({items,gridClass="grid gap-6 sm:grid-cols-2 lg:grid-cols-3",label="Filter by category"}){
 const [active,setActive]=useState("All");
 const categories=["All",...new Set(items.map(item=>item.category))];
 const shown=active==="All"?items:items.filter(item=>item.category===active);
 return <><div role="group" aria-label={label} className="mb-5 flex flex-wrap gap-2">{categories.map(category=><button key={category} type="button" aria-pressed={category===active} onClick={()=>setActive(category)} className={category===active?"min-h-11 rounded-full bg-[#0759D6] px-4 text-xs font-semibold text-white":"min-h-11 rounded-full border border-[#CFDCE9] bg-white/80 px-4 text-xs font-semibold text-[#0759D6]"}>{category}</button>)}</div><p role="status" className="mb-4 text-xs text-[#405673]">{shown.length} {shown.length===1?"item":"items"}</p><div className={gridClass}>{shown.map(item=><div key={item.key} className="min-w-0 [&>article]:h-full">{item.content}</div>)}</div></>
}
