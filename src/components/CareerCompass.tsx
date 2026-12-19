"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, RotateCcw, Share2 } from "lucide-react";
import DownloadButton from "./DownloadButton";
import WhatsAppButton from "./WhatsAppButton";
import careers from "@/data/careers.json";
import courses from "@/data/courses.json";

type Tag = keyof typeof careers.tagToCourse;

export default function CareerCompass() {
  const [step, setStep] = useState(0);
  const [tags, setTags] = useState<string[]>([]);
  const done = step >= careers.quiz.length;

  const scores = tags.reduce<Record<string, number>>((a, t) => ({ ...a, [t]: (a[t] ?? 0) + 1 }), {});
  const top = (Object.entries(scores).sort((a, b) => b[1] - a[1])[0]?.[0] ?? "agentic") as Tag;
  const course = courses.find((c) => c.slug === careers.tagToCourse[top])!;
  const role = careers.tagToRole[top];
  const pct = Math.round((step / careers.quiz.length) * 100);

  async function share() {
    const text = `My AI Career Compass result: ${role}. Find yours with Srinivasan Ramanujam (One Yoto):`;
    const url = `${window.location.origin}/careers#compass`;
    if (navigator.share) await navigator.share({ text, url }).catch(() => {});
    else window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`, "_blank");
  }

  return (
    <div id="compass" className="card scroll-mt-24 overflow-hidden">
      <div className="flex items-center gap-4 bg-gradient-to-r from-violet-600 via-pink-500 to-amber-400 p-6 text-white">
        <Image src="/images/srinivasan-headshot.jpg" alt="Srinivasan Ramanujam" width={64} height={64} className="rounded-full border-4 border-white/70" />
        <div>
          <p className="text-xs font-bold uppercase tracking-widest">AI Career Compass · 4 questions · 60 seconds</p>
          <p className="font-display text-2xl font-extrabold">Which top AI role fits you?</p>
        </div>
      </div>
      <div className="h-2 bg-slate-100">
        <div className="h-2 bg-gradient-to-r from-violet-600 to-pink-500 transition-all" style={{ width: `${done ? 100 : pct}%` }} />
      </div>
      <div className="p-6 md:p-8">
        {!done ? (
          <>
            <p className="text-sm font-bold text-pink-600">
              Question {step + 1} of {careers.quiz.length}
            </p>
            <p className="mt-1 font-display text-2xl font-extrabold text-ink">{careers.quiz[step].q}</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {careers.quiz[step].options.map((o, i) => (
                <button
                  key={o.label}
                  onClick={() => {
                    setTags([...tags, ...o.tags]);
                    setStep(step + 1);
                  }}
                  className="rounded-2xl border-2 border-slate-200 p-4 text-left font-bold text-ink transition hover:-translate-y-0.5 hover:border-transparent hover:text-white"
                  onMouseEnter={(e) => (e.currentTarget.style.background = ["#7C3AED", "#EC4899", "#F59E0B", "#10B981", "#06B6D4"][i])}
                  onMouseLeave={(e) => (e.currentTarget.style.background = "")}
                >
                  {o.label}
                </button>
              ))}
            </div>
          </>
        ) : (
          <div className="grid gap-6 md:grid-cols-[1fr_auto]">
            <div>
              <p className="text-sm font-bold uppercase tracking-widest text-emerald-600">Your best-fit AI role</p>
              <p className="mt-1 font-display text-4xl font-extrabold grad-text">{role}</p>
              <p className="mt-3 text-slate-600">
                Your reverse-engineered path starts with <b>{course.title}</b> ({course.hours} hours): {course.tagline}
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <DownloadButton slug={course.slug} title={`${course.title} · ${course.hours}h TOC`} source={`compass-${top}`} label="Get my course TOC (PDF)" className="btn btn-primary" />
                <WhatsAppButton
                  source={`compass-${top}`}
                  topic="career"
                  text={`Hi Srinivasan, my AI Career Compass result is "${role}". I'd like to discuss the ${course.title} (${course.hours}h) program, batch dates and fees.`}
                  label="Discuss on WhatsApp"
                />
                <Link href={`/courses/${course.slug}`} className="btn btn-ghost">
                  See the full TOC <ArrowRight size={16} />
                </Link>
              </div>
              <div className="mt-4 flex flex-wrap gap-4 text-sm font-bold">
                <button onClick={share} className="flex items-center gap-1 text-violet-700">
                  <Share2 size={16} /> Share my result
                </button>
                <button onClick={() => (setStep(0), setTags([]))} className="flex items-center gap-1 text-slate-500">
                  <RotateCcw size={16} /> Retake
                </button>
                <Link href="/assistant" className="text-pink-600">
                  Ask the AI mentor about this role →
                </Link>
              </div>
            </div>
            <div className="hidden rounded-3xl p-6 text-center text-white md:block" style={{ backgroundImage: `linear-gradient(150deg, ${course.colors[0]}, ${course.colors[1]})` }}>
              <p className="font-display text-6xl font-extrabold">{course.hours}h</p>
              <p className="font-bold">{course.modules.length} modules</p>
              <p className="mt-2 text-xs opacity-90">{course.code}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
