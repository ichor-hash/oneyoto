"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { X, Download, Sparkles } from "lucide-react";

type Open = { slug?: string; title?: string; source: string };
type Ctx = { openLead: (o: Open) => void; download: (o: Open) => void };
const LeadCtx = createContext<Ctx | null>(null);

export const useLead = () => {
  const c = useContext(LeadCtx);
  if (!c) throw new Error("useLead outside LeadProvider");
  return c;
};

const pdfFor = (slug?: string) => `/pdfs/${slug ?? "oneyoto-ai-career-catalog"}.pdf`;

function triggerDownload(href: string) {
  const a = document.createElement("a");
  a.href = href;
  a.download = "";
  document.body.appendChild(a);
  a.click();
  a.remove();
}

export default function LeadProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [open, setOpen] = useState<Open | null>(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  // Referral loop entry: remember ?ref=CODE from a shared link
  useEffect(() => {
    const ref = new URLSearchParams(window.location.search).get("ref");
    if (ref && /^Y[0-9A-F]{7}$/.test(ref)) localStorage.setItem("yoto_ref", ref);
  }, []);

  const download = useCallback(
    (o: Open) => {
      const saved = localStorage.getItem("yoto_lead");
      if (saved) {
        triggerDownload(pdfFor(o.slug));
        const { code } = JSON.parse(saved) as { code: string };
        router.push(`/thank-you?c=${o.slug ?? "catalog"}&code=${code}`);
      } else setOpen(o);
    },
    [router],
  );

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!open) return;
    setBusy(true);
    setErr("");
    const f = new FormData(e.currentTarget);
    const res = await fetch("/api/leads", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        name: f.get("name"),
        email: f.get("email"),
        role: f.get("role"),
        interest: open.title ?? "AI Career Catalog",
        source: open.source,
        ref: localStorage.getItem("yoto_ref"),
      }),
    });
    const data = await res.json();
    setBusy(false);
    if (!res.ok) return setErr(data.error ?? "Something went wrong");
    localStorage.setItem("yoto_lead", JSON.stringify({ code: data.code, name: f.get("name") }));
    triggerDownload(pdfFor(open.slug));
    const slug = open.slug ?? "catalog";
    setOpen(null);
    router.push(`/thank-you?c=${slug}&code=${data.code}`);
  }

  return (
    <LeadCtx.Provider value={{ openLead: setOpen, download }}>
      {children}
      {open && (
        <div className="fixed inset-0 z-[60] grid place-items-center bg-ink/70 p-4 backdrop-blur-sm" role="dialog" aria-modal="true">
          <div className="card relative w-full max-w-lg overflow-hidden">
            <div className="flex items-center gap-4 bg-gradient-to-r from-violet-600 via-pink-500 to-amber-400 p-5 text-white">
              <Image src="/images/srinivasan-headshot.jpg" alt="Srinivasan Ramanujam" width={64} height={64} className="rounded-full border-4 border-white/80" />
              <div>
                <p className="text-xs font-bold uppercase tracking-widest opacity-90">Free download · One Yoto</p>
                <p className="font-display text-xl font-extrabold leading-tight">{open.title ?? "AI Career Catalog 2027"}</p>
              </div>
              <button onClick={() => setOpen(null)} className="absolute right-3 top-3 rounded-full bg-white/20 p-1.5" aria-label="Close">
                <X size={18} />
              </button>
            </div>
            <form onSubmit={submit} className="space-y-3 p-6">
              <p className="text-sm text-slate-600">
                Get the detailed, colourful course TOC as a PDF, plus my <b>7-day reverse-engineering challenge</b> to start building this week.
              </p>
              <input name="name" required placeholder="Your name" className="w-full rounded-xl border-2 border-slate-200 px-4 py-3 outline-none focus:border-violet-500" />
              <input name="email" type="email" required placeholder="Email address" className="w-full rounded-xl border-2 border-slate-200 px-4 py-3 outline-none focus:border-violet-500" />
              <select name="role" className="w-full rounded-xl border-2 border-slate-200 px-4 py-3 outline-none focus:border-violet-500" defaultValue="Software developer">
                {["Student / fresher", "Software developer", "Senior engineer / architect", "Manager / founder", "Faculty / trainer", "HR / L&D leader", "Other"].map((r) => (
                  <option key={r}>{r}</option>
                ))}
              </select>
              {err && <p className="text-sm font-semibold text-red-600">{err}</p>}
              <button disabled={busy} className="btn btn-primary w-full justify-center">
                <Download size={18} /> {busy ? "Preparing…" : "Send me the PDF"}
              </button>
              <p className="flex items-center gap-1 text-xs text-slate-500">
                <Sparkles size={12} /> No spam. One useful email a week from Srinivasan. Unsubscribe anytime.
              </p>
            </form>
          </div>
        </div>
      )}
    </LeadCtx.Provider>
  );
}
