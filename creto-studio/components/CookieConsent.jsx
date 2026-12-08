"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

const key = "creto-optional-tracking-v1";
const eventName = "creto-open-cookie-settings";

function enableTracking() {
  if (document.getElementById("creto-optional-gtm")) return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
  const script = document.createElement("script");
  script.id = "creto-optional-gtm";
  script.async = true;
  script.src = "https://www.googletagmanager.com/gtm.js?id=GTM-K7NPXSLJ";
  document.head.appendChild(script);
}

export function CookieSettingsButton() {
  return <button type="button" onClick={() => window.dispatchEvent(new Event(eventName))} className="min-h-10 text-left hover:text-[#8BD8FF] hover:underline">Cookie settings</button>;
}

export default function CookieConsent() {
  const [choice, setChoice] = useState(null);
  const [open, setOpen] = useState(false);
  const [storageError, setStorageError] = useState(false);
  useEffect(() => {
    let saved;
    try { saved = localStorage.getItem(key); } catch {}
    // eslint-disable-next-line react-hooks/set-state-in-effect -- Restore browser preferences after hydration.
    setChoice(saved === "allow" || saved === "reject" ? saved : null);
    setOpen(saved !== "allow" && saved !== "reject");
    if (saved === "allow") enableTracking();
    const show = () => setOpen(true);
    window.addEventListener(eventName, show);
    return () => window.removeEventListener(eventName, show);
  }, []);
  function save(next) {
    try { localStorage.setItem(key, next); } catch {
      setStorageError(true);
      return;
    }
    if (choice === "allow" && next === "reject") { window.location.reload(); return; }
    setChoice(next);
    setOpen(false);
    if (next === "allow") enableTracking();
  }
  if (!open) return null;
  return <aside aria-label="Optional tracking preferences" className="creto-consent-panel fixed bottom-24 left-3 right-3 z-[90] rounded-2xl border border-[#CFDCE9] bg-[#FCFAF6] p-4 text-[#102744] shadow-xl sm:bottom-6 sm:left-16 sm:right-auto sm:max-w-md sm:p-5">
    <h2 className="text-lg font-semibold">Your privacy choices</h2>
    <p className="mt-2 text-sm leading-6 text-[#405673]">We use necessary website functions and can enable optional analytics and marketing tags with your permission. You can change your choice any time. <Link href="/policies/cookies" className="font-semibold text-[#0759D6] underline">Cookie policy</Link></p>
    {storageError && <p role="alert" className="mt-2 text-xs text-[#405673]">Your browser could not save this choice. Clear site data or enable site storage and try again.</p>}
    {choice === "allow" && <p className="mt-2 text-xs text-[#405673]">Rejecting optional tracking reloads this page.</p>}
    <div className="mt-4 flex flex-wrap gap-2">
      <button type="button" onClick={() => save("reject")} className="min-h-11 flex-1 rounded-xl border border-[#0759D6] px-4 py-2 text-sm font-semibold text-[#0759D6]">Reject optional</button>
      <button type="button" onClick={() => save("allow")} className="min-h-11 flex-1 rounded-xl border border-[#0759D6] px-4 py-2 text-sm font-semibold text-[#0759D6]">Allow optional</button>
      {choice && <button type="button" onClick={() => setOpen(false)} className="min-h-11 w-full text-sm text-[#405673] underline">Keep current choice</button>}
    </div>
  </aside>;
}
