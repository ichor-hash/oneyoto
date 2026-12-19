"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { X, Gift } from "lucide-react";
import { useLead } from "./LeadProvider";

/** Sticky bottom CTA bar (after scrolling) + one-time exit-intent offer. */
export default function Engagement() {
  const { openLead } = useLead();
  const [show, setShow] = useState(false);
  const [exit, setExit] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 700);
    const onLeave = (e: MouseEvent) => {
      if (e.clientY < 8 && !sessionStorage.getItem("yoto_exit") && !localStorage.getItem("yoto_lead")) {
        sessionStorage.setItem("yoto_exit", "1");
        setExit(true);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <>
      {show && !hidden && (
        <div className="fixed inset-x-0 bottom-0 z-40 p-3">
          <div className="mx-auto flex max-w-4xl items-center gap-3 rounded-full bg-ink/95 py-2 pl-2 pr-3 text-white shadow-2xl backdrop-blur">
            <Image src="/images/srinivasan-headshot.jpg" alt="Srinivasan" width={44} height={44} className="rounded-full border-2 border-yoto" />
            <p className="hidden flex-1 text-sm sm:block">
              <b className="text-yoto">Free:</b> Your 2027 AI career catalog with 8 course TOCs and the top AI roles in India, ranked.
            </p>
            <p className="flex-1 text-sm sm:hidden">Free AI career catalog</p>
            <button onClick={() => openLead({ source: "sticky-bar", title: "AI Career Catalog 2027" })} className="btn btn-yellow !px-4 !py-2 text-sm">
              Get it free
            </button>
            <button onClick={() => setHidden(true)} aria-label="Dismiss" className="opacity-60 hover:opacity-100">
              <X size={18} />
            </button>
          </div>
        </div>
      )}
      {exit && (
        <div className="fixed inset-0 z-[55] grid place-items-center bg-ink/70 p-4" onClick={() => setExit(false)}>
          <div className="card relative max-w-md overflow-hidden text-center" onClick={(e) => e.stopPropagation()}>
            <div className="bg-gradient-to-br from-amber-400 via-pink-500 to-violet-600 p-6 text-white">
              <Gift className="mx-auto" size={40} />
              <p className="mt-2 font-display text-2xl font-extrabold">Wait, before you go!</p>
              <p className="mt-1 text-sm opacity-95">Take the AI Career Catalog: 9 AI roles ranked for India, with the exact course path to each.</p>
            </div>
            <div className="space-y-3 p-6">
              <button
                onClick={() => {
                  setExit(false);
                  openLead({ source: "exit-intent", title: "AI Career Catalog 2027" });
                }}
                className="btn btn-primary w-full justify-center"
              >
                Yes, send me the free catalog
              </button>
              <button onClick={() => setExit(false)} className="text-sm text-slate-500 underline">
                No thanks, I&apos;ll figure out AI on my own
              </button>
            </div>
            <button onClick={() => setExit(false)} className="absolute right-3 top-3 text-white" aria-label="Close">
              <X />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
