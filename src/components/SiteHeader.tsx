"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import Linkedin from "./LinkedinIcon";

const NAV = [
  ["Courses", "/courses"],
  ["AI Careers", "/careers"],
  ["AI Mentor", "/assistant"],
  ["Token Lab", "/token-lab"],
  ["Consulting", "/consulting"],
  ["Journal", "/blog"],
  ["About", "/about"],
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-white/40 bg-white/80 backdrop-blur-xl">
      <div className="h-1 w-full bg-gradient-to-r from-violet-600 via-pink-500 via-50% to-amber-400" />
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="flex items-center gap-3" aria-label="One Yoto home">
          <Image src="/images/oneyoto-logo.png" alt="One Yoto" width={92} height={46} priority className="h-9 w-auto" />
          <span className="hidden border-l-2 border-slate-200 pl-3 text-xs font-bold leading-tight text-slate-600 sm:block">
            Srinivasan Ramanujam
            <br />
            <span className="grad-text">Agentic AI Trainer & Consultant</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-1 lg:flex">
          {NAV.map(([l, h]) => (
            <Link key={h} href={h} className="rounded-full px-3 py-2 text-sm font-bold text-slate-700 hover:bg-violet-50 hover:text-violet-700">
              {l}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-2 lg:flex">
          <a href="https://www.linkedin.com/in/writersrinivasan" target="_blank" rel="noopener" className="rounded-full bg-[#0A66C2] p-2.5 text-white" aria-label="LinkedIn">
            <Linkedin size={18} />
          </a>
          <Link href="/careers#compass" className="btn btn-primary !py-2.5 text-sm">
            Find my AI career →
          </Link>
        </div>
        <button className="lg:hidden" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav className="flex flex-col gap-1 border-t bg-white px-4 py-3 lg:hidden">
          {NAV.map(([l, h]) => (
            <Link key={h} href={h} onClick={() => setOpen(false)} className="rounded-xl px-3 py-2 font-bold text-slate-700 hover:bg-violet-50">
              {l}
            </Link>
          ))}
          <Link href="/careers#compass" onClick={() => setOpen(false)} className="btn btn-primary mt-2 justify-center">
            Find my AI career →
          </Link>
        </nav>
      )}
    </header>
  );
}
