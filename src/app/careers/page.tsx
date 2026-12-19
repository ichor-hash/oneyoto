import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import CareerCompass from "@/components/CareerCompass";
import DownloadButton from "@/components/DownloadButton";
import { careers, courseBySlug, grad, profile } from "@/lib/site";

export const metadata: Metadata = {
  title: "Top AI Jobs in India 2026–2027, Ranked, with Course Paths",
  description:
    "Which AI job is at the top in India? Agentic AI Engineer, Forward Deployed Engineer, AI Architect, AI Consultant, AI PM, MLOps and more, ranked with indicative salaries, skills and the exact course TOC to get there.",
  alternates: { canonical: "/careers" },
};

export default function CareersPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-br from-violet-700 via-fuchsia-600 to-orange-500 text-white">
        <div className="blob left-0 top-0 h-80 w-80 bg-yellow-300" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 lg:grid-cols-[1.3fr_0.7fr]">
          <div>
            <p className="chip bg-white/20">🇮🇳 India · AI jobs · 2026–2027</p>
            <h1 className="mt-4 font-display text-4xl sm:text-5xl font-extrabold leading-tight md:text-6xl">The go-to place for anyone hunting an AI job.</h1>
            <p className="mt-4 max-w-2xl text-lg opacity-95">
              9 AI roles ranked by demand and ceiling, what each one really needs, and the exact reverse-engineered course path to get hired. Curated by {profile.name}, who has trained 95,000+ professionals and students.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#compass" className="btn btn-yellow">
                Take the 60-second Compass
              </a>
              <DownloadButton source="careers-hero" title="AI Career Catalog 2027" label="Download ranked roles (PDF)" className="btn bg-white text-ink" />
            </div>
          </div>
          <div className="relative mx-auto w-64">
            <Image src={profile.photos.headshot} alt={profile.name} width={400} height={400} className="rounded-[2rem] border-8 border-white/30" />
            <p className="absolute -bottom-4 left-1/2 w-max -translate-x-1/2 rounded-full bg-ink px-4 py-2 text-sm font-bold">Your AI career mentor</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14">
        <div className="grid gap-4 md:grid-cols-4">
          {careers.signals.map((s, i) => (
            <div key={i} className="card border-b-8 p-5" style={{ borderColor: ["#7C3AED", "#EC4899", "#F59E0B", "#10B981"][i] }}>
              <p className="font-display text-4xl font-extrabold text-ink">{s.value}</p>
              <p className="mt-1 text-sm text-slate-600">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 space-y-5">
          {careers.roles.map((r) => (
            <article key={r.rank} className="card grid overflow-hidden md:grid-cols-[120px_1fr_300px]">
              <div className="grid place-items-center p-6 text-white" style={{ background: r.color }}>
                <p className="font-display text-6xl font-extrabold">#{r.rank}</p>
              </div>
              <div className="p-6">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="font-display text-2xl font-extrabold text-ink">{r.title}</h2>
                  <span className="chip" style={{ background: r.color + "22", color: r.color }}>
                    {r.badge}
                  </span>
                </div>
                <p className="mt-1 text-sm font-bold text-slate-500">Pay: {r.pay}</p>
                <p className="mt-2 text-slate-700">{r.why}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {r.skills.map((s) => (
                    <span key={s} className="chip bg-slate-100 text-slate-700">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
              <div className="space-y-2 bg-slate-50 p-6">
                <p className="text-xs font-bold uppercase tracking-widest text-slate-500">Course path</p>
                {r.courses.map((s, i) => {
                  const c = courseBySlug(s)!;
                  return (
                    <Link key={s} href={`/courses/${s}`} className="block rounded-2xl p-3 text-sm font-bold text-white" style={grad(c.colors)}>
                      {i + 1}. {c.title} · {c.hours}h <ArrowRight size={14} className="inline" />
                    </Link>
                  );
                })}
              </div>
            </article>
          ))}
        </div>
        <p className="mt-6 text-xs text-slate-500">
          Salary figures are indicative ranges compiled from 2026 Indian job-market reports and vary by city, company and skill depth. Sources:{" "}
          {careers.sources.map((s, i) => (
            <span key={s.url}>
              <a href={s.url} target="_blank" rel="noopener nofollow" className="underline">
                {s.label}
              </a>
              {i < careers.sources.length - 1 ? " · " : ""}
            </span>
          ))}
        </p>
      </section>

      <section className="mx-auto max-w-5xl px-4">
        <CareerCompass />
      </section>
    </>
  );
}
