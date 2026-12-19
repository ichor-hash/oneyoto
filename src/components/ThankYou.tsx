"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Copy, Gift, MessageCircle } from "lucide-react";
import Linkedin from "./LinkedinIcon";
import WhatsAppButton from "./WhatsAppButton";

const CHALLENGE = [
  "Day 1 · Use a live chatbot, then list the 5 things it must be doing under the hood",
  "Day 2 · Open a Kaggle notebook that works and break it on purpose: leak the label",
  "Day 3 · Build a 20-line RAG over your own resume, then starve the retrieval",
  "Day 4 · Draw a LangGraph state machine for a task you do every week",
  "Day 5 · Give an agent one tool and make it fail safely",
  "Day 6 · Measure tokens: full context vs a scoped context (see Token Lab)",
  "Day 7 · Explain what you built in a 60-second LinkedIn video and tag Srinivasan",
];

export default function ThankYou() {
  const [code, setCode] = useState("");
  const [course, setCourse] = useState("catalog");
  const [count, setCount] = useState(0);
  const [copied, setCopied] = useState(false);
  const [origin, setOrigin] = useState("https://oneyoto.vercel.app");

  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const c = p.get("code") ?? JSON.parse(localStorage.getItem("yoto_lead") ?? "{}").code ?? "";
    // eslint-disable-next-line react-hooks/set-state-in-effect -- read browser-only URL/storage once
    setCode(c);
    setCourse(p.get("c") ?? "catalog");
    setOrigin(window.location.origin);
    if (c)
      fetch(`/api/referrals?code=${c}`)
        .then((r) => r.json())
        .then((d) => setCount(d.count ?? 0))
        .catch(() => {});
  }, []);

  const link = `${origin}/?ref=${code}`;
  const msg = `I just got a free, detailed AI course roadmap from Srinivasan Ramanujam (One Yoto). If you want an AI job in 2027, start here: ${link}`;
  const pdf = course === "catalog" ? "/pdfs/oneyoto-ai-career-catalog.pdf" : `/pdfs/${course}.pdf`;

  return (
    <div className="mx-auto max-w-5xl px-4 py-14">
      <div className="card overflow-hidden">
        <div className="grid items-center gap-6 bg-gradient-to-r from-emerald-500 via-cyan-500 to-violet-600 p-8 text-white md:grid-cols-[auto_1fr]">
          <Image src="/images/srinivasan-headshot.jpg" alt="Srinivasan Ramanujam" width={120} height={120} className="rounded-full border-4 border-white" />
          <div>
            <p className="text-sm font-bold uppercase tracking-widest">Your download has started 🎉</p>
            <h1 className="font-display text-4xl font-extrabold">Welcome to the One Yoto builders&apos; circle.</h1>
            <p className="mt-2 opacity-95">
              Didn&apos;t start?{" "}
              <a href={pdf} download className="font-bold underline">
                Download the PDF again
              </a>
              . I&apos;ll send you one useful email a week. No fluff, just things you can build.
            </p>
          </div>
        </div>

        <div className="grid gap-8 p-8 md:grid-cols-2">
          <div>
            <h2 className="font-display text-2xl font-extrabold text-ink">Your 7-day reverse-engineering challenge</h2>
            <ol className="mt-4 space-y-2">
              {CHALLENGE.map((c, i) => (
                <li key={c} className="rounded-xl p-3 text-sm font-semibold text-white" style={{ background: ["#7C3AED", "#EC4899", "#F43F5E", "#F59E0B", "#10B981", "#06B6D4", "#3B82F6"][i] }}>
                  {c}
                </li>
              ))}
            </ol>
          </div>

          <div className="space-y-5">
            <div className="rainbow-border p-1">
              <div className="rounded-[1.3rem] bg-white p-6">
              <p className="flex items-center gap-2 font-display text-2xl font-extrabold text-ink">
                <Gift className="text-pink-500" /> Refer 3 friends, unlock a 1:1 roadmap session
              </p>
              <p className="mt-2 text-sm text-slate-600">When 3 friends grab their free roadmap with your link, you unlock a personal 20-minute AI career roadmap session with Srinivasan.</p>
              <div className="mt-4 h-4 overflow-hidden rounded-full bg-slate-100">
                <div className="h-4 rounded-full bg-gradient-to-r from-violet-600 via-pink-500 to-amber-400 transition-all" style={{ width: `${Math.min(100, (count / 3) * 100)}%` }} />
              </div>
              <p className="mt-1 text-sm font-bold text-ink">{count >= 3 ? "🎉 Unlocked! Email srinivasan@oneyoto.in with your code to book." : `${count} / 3 friends joined`}</p>
              {code && (
                <>
                  <div className="mt-4 flex items-center gap-2 rounded-xl bg-slate-100 p-2">
                    <code className="flex-1 truncate text-xs">{link}</code>
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(link);
                        setCopied(true);
                      }}
                      className="rounded-lg bg-ink p-2 text-white"
                      aria-label="Copy link"
                    >
                      <Copy size={14} />
                    </button>
                  </div>
                  {copied && <p className="text-xs font-bold text-emerald-600">Copied!</p>}
                  <p className="mt-1 text-xs text-slate-500">
                    Your code: <b>{code}</b>
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <a href={`https://wa.me/?text=${encodeURIComponent(msg)}`} target="_blank" rel="noopener" className="btn !px-4 !py-2 text-sm text-white" style={{ background: "#25D366" }}>
                      <MessageCircle size={16} /> WhatsApp
                    </a>
                    <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(link)}`} target="_blank" rel="noopener" className="btn !px-4 !py-2 text-sm text-white" style={{ background: "#0A66C2" }}>
                      <Linkedin size={16} /> LinkedIn
                    </a>
                  </div>
                </>
              )}
              </div>
            </div>
            <div className="card p-6">
              <p className="font-display text-xl font-extrabold text-ink">Next best step</p>
              <div className="mt-3 grid gap-2">
                <Link href="/assistant" className="btn btn-violet justify-center">
                  Ask the AI mentor about your plan
                </Link>
                <WhatsAppButton source="thank-you" topic="career" label="WhatsApp me to book a clarity call" className="btn justify-center text-white" />
                <a href="mailto:srinivasan@oneyoto.in?subject=AI%20Career%20Clarity%20Call" className="btn btn-primary justify-center">
                  Book a free 30-min clarity call
                </a>
                <a href="https://www.linkedin.com/in/writersrinivasan" target="_blank" rel="noopener" className="btn btn-ghost justify-center">
                  Follow Srinivasan on LinkedIn
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
