import type { Metadata } from "next";
import Image from "next/image";
import { BookOpen, Mail } from "lucide-react";
import Linkedin from "@/components/LinkedinIcon";
import { mailto, profile } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Srinivasan Ramanujam: 25 Years of Engineering, 95,000+ Trained",
  description:
    "Srinivasan Ramanujam, founder of One Yoto: software engineer turned Agentic AI product builder and trainer. IBM, Thomson Reuters, Infosys, Accenture, TCS. 95,000+ professionals and students (including 5,000+ at Hexaware) and 1,000+ educators trained. Author of 5 Tamil books.",
  alternates: { canonical: "/about" },
};

const COLORS = ["#7C3AED", "#EC4899", "#F59E0B", "#10B981", "#06B6D4", "#3B82F6", "#E30613", "#8B5CF6"];

export default function About() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="blob left-0 top-0 h-80 w-80 bg-amber-300" />
        <div className="blob right-0 top-20 h-80 w-80 bg-violet-400" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="rainbow-border mx-auto max-w-sm p-2">
            <Image src={profile.photos.headshot} alt={profile.name} width={900} height={900} priority className="rounded-[1.3rem]" />
          </div>
          <div>
            <p className="chip bg-white text-violet-700 shadow">Speaker · Trainer · Consultant · Founder · Author</p>
            <h1 className="mt-4 font-display text-4xl sm:text-5xl font-extrabold text-ink md:text-6xl">{profile.name}</h1>
            <p className="mt-2 text-xl font-bold grad-text">{profile.headline}</p>
            <p className="mt-5 text-lg text-slate-700">{profile.about}</p>
            <p className="mt-4 text-lg text-slate-700">
              Most AI projects fail on execution, not technology. That&apos;s why I build both the system <i>and</i> the team that runs it, and why every program I teach starts with a working system you take apart.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={mailto("Hello Srinivasan")} className="btn btn-primary">
                <Mail size={18} /> {profile.email}
              </a>
              <a href={profile.linkedin} target="_blank" rel="noopener" className="btn text-white" style={{ background: "#0A66C2" }}>
                <Linkedin /> LinkedIn
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-6">
          {profile.stats.map((s, i) => (
            <div key={s.label} className="rounded-3xl p-5 text-white" style={{ background: COLORS[i] }}>
              <p className="font-display text-3xl font-extrabold">{s.value}</p>
              <p className="text-xs font-semibold opacity-95">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-16 lg:grid-cols-2">
        <div>
          <h2 className="font-display text-3xl font-extrabold text-ink">25 years, from clinical data to Agentic AI</h2>
          <ol className="relative mt-6 space-y-5 border-l-4 border-violet-200 pl-6">
            {profile.journey.map((j, i) => (
              <li key={j.years + j.org}>
                <span className="absolute -left-[11px] mt-1 h-4 w-4 rounded-full border-4 border-white" style={{ background: COLORS[i % COLORS.length] }} />
                <p className="text-xs font-bold uppercase tracking-widest" style={{ color: COLORS[i % COLORS.length] }}>
                  {j.years}
                </p>
                <p className="font-display text-lg font-extrabold text-ink">
                  {j.role} · {j.org}
                </p>
                <p className="text-sm text-slate-600">{j.note}</p>
              </li>
            ))}
          </ol>
        </div>
        <div className="space-y-6">
          <div className="card p-6">
            <h3 className="font-display text-2xl font-extrabold text-ink">Organisations trained</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {profile.clients.map((c, i) => (
                <span key={c} className="chip px-4 py-2 text-sm text-white" style={{ background: COLORS[i % COLORS.length] }}>
                  {c}
                </span>
              ))}
            </div>
            <p className="mt-3 text-sm text-slate-500">{profile.clientNote}</p>
            <ul className="mt-3 space-y-1 text-sm text-slate-700">
              {profile.campus.map((c) => (
                <li key={c}>🎓 {c}</li>
              ))}
            </ul>
          </div>
          <div className="card p-6">
            <h3 className="font-display text-2xl font-extrabold text-ink">Expertise</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {profile.expertise.map((e) => (
                <span key={e} className="chip bg-violet-50 text-violet-700">
                  {e}
                </span>
              ))}
            </div>
          </div>
          <div className="card p-6">
            <h3 className="flex items-center gap-2 font-display text-2xl font-extrabold text-ink">
              <BookOpen className="text-pink-500" /> Author of 5 Tamil books
            </h3>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {profile.books.map((b, i) => (
                <li key={b} className="rounded-xl p-3 text-sm font-bold text-white" style={{ background: COLORS[(i + 3) % COLORS.length] }}>
                  📖 {b}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-ink py-16 text-white">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="font-display text-3xl font-extrabold">On the ground</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-4">
            {[profile.photos.stage, profile.photos.award, profile.photos.students, profile.photos.group].map((p, i) => (
              <div key={p} className="relative h-56 overflow-hidden rounded-3xl">
                <Image src={p} alt={`Srinivasan Ramanujam at SRM, photo ${i + 1}`} fill sizes="25vw" className="object-cover transition hover:scale-105" />
              </div>
            ))}
          </div>
          <p className="mt-3 text-sm text-indigo-300">SRM · Smart Ration Dispenser Hackathon 2026</p>
        </div>
      </section>
    </>
  );
}
