import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock, Layers } from "lucide-react";
import DownloadButton from "@/components/DownloadButton";
import { courses, grad } from "@/lib/site";

export const metadata: Metadata = {
  title: "AI Course TOCs: AI·ML·DL 40h, Agentic AI Developer 60h, FDE 30h & more",
  description:
    "Detailed, downloadable course tables of contents for AI·ML·DL (40 hours), Agentic AI Developer (60 hours), Forward Deployed Engineer (30 hours), AI Architect, MLOps/LLMOps, AI PM, Faculty FDP and GenAI for professionals. By Srinivasan Ramanujam, One Yoto.",
  alternates: { canonical: "/courses" },
};

export default function CoursesPage() {
  const total = courses.reduce((a, c) => a + c.hours, 0);
  return (
    <div className="mx-auto max-w-7xl px-4 py-14">
      <div className="text-center">
        <p className="chip bg-violet-100 text-violet-700">📘 {courses.length} programs · {total} hours of detailed TOCs</p>
        <h1 className="mt-4 font-display text-4xl sm:text-5xl font-extrabold text-ink md:text-6xl">
          Every top AI role. <span className="grad-text">One reverse-engineered path.</span>
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
          Every module opens with a working system you take apart, then a lab, a deliberate &ldquo;break it&rdquo; drill and a deliverable for your portfolio. Download any TOC as a colourful PDF.
        </p>
        <div className="mt-6 flex justify-center">
          <DownloadButton source="courses-catalog" title="AI Career Catalog 2027 (all programs)" label="Download the full catalog" className="btn btn-yellow" />
        </div>
      </div>
      <div className="mt-14 grid gap-6 md:grid-cols-2">
        {courses.map((c, i) => (
          <article key={c.slug} className="card flex flex-col overflow-hidden">
            <div className="relative p-7 text-white" style={grad(c.colors)}>
              {i < 3 && <span className="chip absolute right-5 top-5 bg-white text-ink">⭐ Flagship</span>}
              <p className="text-xs font-bold uppercase tracking-widest opacity-90">{c.code} · {c.level}</p>
              <h2 className="mt-2 font-display text-3xl font-extrabold">{c.title}</h2>
              <p className="mt-1 opacity-95">{c.tagline}</p>
              <div className="mt-4 flex gap-3 text-sm font-bold">
                <span className="chip bg-white/20">
                  <Clock size={14} /> {c.hours} hours
                </span>
                <span className="chip bg-white/20">
                  <Layers size={14} /> {c.modules.length} modules
                </span>
              </div>
            </div>
            <div className="flex flex-1 flex-col p-7">
              <p className="text-sm text-slate-600">
                <b>For:</b> {c.audience}
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {c.roles.map((r) => (
                  <span key={r} className="chip" style={{ background: c.colors[0] + "18", color: c.colors[0] }}>
                    {r}
                  </span>
                ))}
              </div>
              <div className="mt-5 flex flex-1 items-end gap-3">
                <DownloadButton slug={c.slug} title={`${c.title} · ${c.hours}h TOC`} source="courses" label="PDF" className="btn btn-primary !py-2.5 text-sm" />
                <Link href={`/courses/${c.slug}`} className="btn btn-ghost !py-2.5 text-sm">
                  View full TOC <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
