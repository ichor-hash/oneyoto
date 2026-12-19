"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { X, ArrowLeft } from "lucide-react";
import WhatsAppIcon from "./WhatsAppIcon";
import { WA_TOPICS, WHATSAPP_DISPLAY, trackWhatsApp, whatsappLink, type WaTopic } from "@/lib/whatsapp";

const COURSE_NAMES: Record<string, string> = {
  "ai-ml-dl-mastery-40hr": "AI · ML · DL Mastery (40h)",
  "agentic-ai-developer-60hr": "Agentic AI Developer (60h)",
  "forward-deployed-engineer-30hr": "Forward Deployed Engineer (30h)",
  "ai-solutions-architect-40hr": "AI Solutions & Agent Architect (40h)",
  "llmops-mlops-engineer-40hr": "MLOps & LLMOps Engineer (40h)",
  "ai-product-leadership-20hr": "AI Product Manager & AI Leadership (20h)",
  "ai-trainer-faculty-fdp-30hr": "AI Train-the-Trainer & Faculty FDP (30h)",
  "ai-employee-intensive-16hr": "AI Employee Intensive (16h)",
};

/** Floating WhatsApp enquiry funnel: pick a topic → (optional) name → pre-filled WhatsApp chat. */
export default function WhatsAppWidget() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [nudge, setNudge] = useState(false);
  const [topic, setTopic] = useState<WaTopic | null>(null);
  const [name, setName] = useState("");
  const [course, setCourse] = useState("");

  const pageCourse = COURSE_NAMES[path.split("/courses/")[1] ?? ""] ?? "";

  // one gentle nudge per session after 25s, if the visitor hasn't opened it
  useEffect(() => {
    if (sessionStorage.getItem("yoto_wa_nudge")) return;
    const t = setTimeout(() => {
      sessionStorage.setItem("yoto_wa_nudge", "1");
      setNudge(true);
    }, 25000);
    return () => clearTimeout(t);
  }, []);

  function openPanel() {
    setOpen(true);
    setNudge(false);
    setCourse(pageCourse);
    const saved = localStorage.getItem("yoto_lead");
    if (saved && !name) setName((JSON.parse(saved) as { name?: string }).name ?? "");
  }

  const message = topic ? topic.message({ name: name.trim() || undefined, course: course || undefined }) : "";

  return (
    <div className="fixed bottom-24 right-4 z-[45] flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      {open && (
        <div className="card w-[min(92vw,360px)] overflow-hidden">
          <div className="flex items-center gap-3 bg-[#075E54] p-4 text-white">
            <Image src="/images/srinivasan-headshot.jpg" alt="Srinivasan Ramanujam" width={44} height={44} className="rounded-full border-2 border-white" />
            <div className="flex-1">
              <p className="font-bold leading-tight">Srinivasan Ramanujam</p>
              <p className="text-xs opacity-90">One Yoto · WhatsApp {WHATSAPP_DISPLAY}</p>
            </div>
            <button onClick={() => setOpen(false)} aria-label="Close WhatsApp chat" className="opacity-80 hover:opacity-100">
              <X size={18} />
            </button>
          </div>
          <div className="space-y-3 bg-[#ECE5DD] p-4">
            <div className="max-w-[90%] rounded-2xl rounded-tl-sm bg-white p-3 text-sm text-slate-800 shadow-sm">
              👋 Vanakkam! I&apos;m Srinivasan. What would you like help with? Pick one and we&apos;ll continue on WhatsApp.
            </div>
            {!topic ? (
              <div className="grid gap-2">
                {WA_TOPICS.map((t) => (
                  <button key={t.id} onClick={() => setTopic(t)} className="rounded-xl bg-white px-3 py-2.5 text-left text-sm font-bold text-[#075E54] shadow-sm hover:bg-emerald-50">
                    {t.emoji} {t.label}
                  </button>
                ))}
              </div>
            ) : (
              <div className="space-y-2">
                <button onClick={() => setTopic(null)} className="flex items-center gap-1 text-xs font-bold text-slate-600">
                  <ArrowLeft size={14} /> Change topic
                </button>
                <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name (optional)" className="w-full rounded-xl border-0 px-3 py-2 text-sm shadow-sm outline-none ring-emerald-400 focus:ring-2" />
                {(topic.id === "course" || topic.id === "corporate") && (
                  <select value={course} onChange={(e) => setCourse(e.target.value)} className="w-full rounded-xl border-0 px-3 py-2 text-sm shadow-sm">
                    <option value="">Any / not sure yet</option>
                    {Object.values(COURSE_NAMES).map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </select>
                )}
                <div className="ml-auto max-w-[92%] rounded-2xl rounded-tr-sm bg-[#DCF8C6] p-3 text-sm text-slate-800 shadow-sm">{message}</div>
                <a
                  href={whatsappLink(message)}
                  target="_blank"
                  rel="noopener"
                  onClick={() => trackWhatsApp(topic.id, "widget")}
                  className="btn w-full justify-center text-white"
                  style={{ background: "#25D366" }}
                >
                  <WhatsAppIcon /> Send on WhatsApp
                </a>
                <p className="text-center text-[11px] text-slate-500">Opens WhatsApp with this message. You can edit it before sending.</p>
              </div>
            )}
          </div>
        </div>
      )}
      {nudge && !open && (
        <button onClick={openPanel} className="card max-w-[260px] px-4 py-3 text-left text-sm font-semibold text-ink">
          💬 Questions about AI careers or batches? <span className="text-[#128C7E]">WhatsApp me directly →</span>
        </button>
      )}
      <button
        onClick={() => (open ? setOpen(false) : openPanel())}
        aria-label="Chat on WhatsApp"
        className="relative grid h-14 w-14 place-items-center rounded-full text-white shadow-xl transition hover:scale-105"
        style={{ background: "#25D366" }}
      >
        <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-30" />
        <WhatsAppIcon size={30} />
      </button>
    </div>
  );
}
