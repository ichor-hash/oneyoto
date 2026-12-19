import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, Mail } from "lucide-react";
import Linkedin from "@/components/LinkedinIcon";
import DownloadButton from "@/components/DownloadButton";
import WhatsAppButton from "@/components/WhatsAppButton";
import { mailto, profile } from "@/lib/site";

export const metadata: Metadata = {
  title: "Agentic AI Consulting & Corporate AI Training in India",
  description:
    "Agentic AI readiness diagnostics, multi-agent product development, corporate AI academies, faculty development programs, CXO briefings and LLM token-cost optimisation by One Yoto and Srinivasan Ramanujam.",
  alternates: { canonical: "/consulting" },
};

const C = [
  ["#7C3AED", "#EC4899"],
  ["#F59E0B", "#E30613"],
  ["#10B981", "#06B6D4"],
  ["#EC4899", "#F59E0B"],
  ["#3B82F6", "#8B5CF6"],
  ["#06B6D4", "#10B981"],
];

export default function Consulting() {
  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-500 via-cyan-600 to-indigo-700 text-white">
        <div className="blob right-0 top-0 h-80 w-80 bg-yellow-300" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 lg:grid-cols-[1.3fr_0.7fr]">
          <div>
            <p className="chip bg-white/20">🏢 For CXOs, L&D heads, engineering leaders & colleges</p>
            <h1 className="mt-4 font-display text-4xl sm:text-5xl font-extrabold leading-tight md:text-6xl">From AI demos to deployed agents, and a team that can run them.</h1>
            <p className="mt-4 max-w-2xl text-lg opacity-95">
              Most AI projects fail on execution, not technology. One Yoto builds the system <b>and</b> trains the people who own it, with 25 years of engineering and 95,000+ professionals and students trained behind every engagement.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a id="book" href={mailto("Agentic AI Readiness Diagnostic — booking", "Company:\nTeam size:\nCurrent AI stack:\nWhat we want to achieve:\n")} className="btn btn-yellow scroll-mt-24">
                Book a free 60-min diagnostic <ArrowRight size={18} />
              </a>
              <WhatsAppButton source="consulting-hero" topic="corporate" label="WhatsApp for a proposal" />
              <a href={profile.linkedin} target="_blank" rel="noopener" className="btn bg-white text-ink">
                <Linkedin /> Message on LinkedIn
              </a>
            </div>
          </div>
          <Image src={profile.photos.headshot} alt={profile.name} width={500} height={500} className="mx-auto w-72 rounded-[2rem] border-8 border-white/30" />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {profile.consulting.map((s, i) => (
            <div key={s.title} className="card flex flex-col overflow-hidden">
              <div className="h-3" style={{ backgroundImage: `linear-gradient(90deg, ${C[i][0]}, ${C[i][1]})` }} />
              <div className="flex flex-1 flex-col p-6">
                <p className="font-display text-2xl font-extrabold text-ink">{s.title}</p>
                <p className="mt-2 flex-1 text-slate-600">{s.text}</p>
                <a href={mailto(s.title)} className="mt-5 inline-flex items-center gap-1 font-bold" style={{ color: C[i][0] }}>
                  {s.cta} <ArrowRight size={16} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4">
        <div className="grid gap-6 rounded-[2rem] bg-gradient-to-r from-violet-50 via-pink-50 to-amber-50 p-8 md:grid-cols-3">
          {[
            ["1. Diagnose", "60-minute free readiness diagnostic with your leads. You see the concrete skill and architecture gaps."],
            ["2. Pilot", "A 1-day workshop or a 2-week agent pilot on your real data, with evals from Day 1."],
            ["3. Scale", "A 40–60 hour academy plus production build, with handover runbooks so your team owns it."],
          ].map(([t, d]) => (
            <div key={t}>
              <p className="font-display text-2xl font-extrabold grad-text">{t}</p>
              <p className="mt-2 text-slate-700">{d}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 text-center">
          <p className="font-display text-3xl font-extrabold text-ink">Trusted by teams at</p>
          <p className="mt-3 text-lg font-bold text-slate-600">{profile.clients.join(" · ")}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <WhatsAppButton source="consulting-bottom" topic="consulting" label="WhatsApp Srinivasan" />
            <a href={mailto("Corporate AI training proposal")} className="btn btn-primary">
              <Mail size={18} /> Request a proposal
            </a>
            <DownloadButton source="consulting" title="AI Career Catalog 2027 (all programs)" label="Download all program TOCs" className="btn btn-ghost" />
          </div>
        </div>
      </section>
    </>
  );
}
