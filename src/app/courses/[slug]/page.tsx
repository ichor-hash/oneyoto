import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Bomb, CheckCircle2, FlaskConical, PackageCheck, Search } from "lucide-react";
import DownloadButton from "@/components/DownloadButton";
import TrainerCard from "@/components/TrainerCard";
import WhatsAppButton from "@/components/WhatsAppButton";
import { SITE_URL, courseBySlug, courses, grad, mailto, profile } from "@/lib/site";

export function generateStaticParams() {
  return courses.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const c = courseBySlug((await params).slug);
  if (!c) return {};
  return {
    title: `${c.title} · ${c.hours}-Hour Course TOC (PDF)`,
    description: `${c.tagline} Detailed ${c.hours}-hour table of contents: ${c.modules.map((m) => m.title).join(", ")}. Reverse-engineering method by Srinivasan Ramanujam, One Yoto.`,
    alternates: { canonical: `/courses/${c.slug}` },
  };
}

function mix(a: string, b: string, t: number) {
  const p = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const [x, y] = [p(a), p(b)];
  return `rgb(${x.map((v, i) => Math.round(v + (y[i] - v) * t)).join(",")})`;
}

export default async function CoursePage({ params }: { params: Promise<{ slug: string }> }) {
  const c = courseBySlug((await params).slug);
  if (!c) notFound();
  const n = c.modules.length;
  const ld = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: c.title,
    description: c.tagline,
    courseCode: c.code,
    url: `${SITE_URL}/courses/${c.slug}`,
    provider: { "@type": "Organization", name: "One Yoto", sameAs: profile.linkedin },
    instructor: { "@type": "Person", name: profile.name, sameAs: profile.linkedin },
    timeRequired: `PT${c.hours}H`,
    educationalLevel: c.level,
    teaches: c.outcomes,
    hasCourseInstance: { "@type": "CourseInstance", courseMode: ["Onsite", "Online"], courseWorkload: `PT${c.hours}H` },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <section className="relative overflow-hidden text-white" style={grad(c.colors, 135)}>
        <div className="blob right-10 top-0 h-72 w-72 bg-white/40" />
        <div className="relative mx-auto max-w-7xl px-4 py-16">
          <Link href="/courses" className="text-sm font-bold opacity-80 hover:opacity-100">
            ← All programs
          </Link>
          <p className="mt-4 text-sm font-bold uppercase tracking-widest opacity-90">
            {c.code} · {c.level}
          </p>
          <h1 className="mt-2 max-w-4xl font-display text-4xl sm:text-5xl font-extrabold leading-tight md:text-6xl">{c.title}</h1>
          <p className="mt-3 max-w-3xl text-xl font-semibold opacity-95">{c.tagline}</p>
          <blockquote className="mt-6 max-w-3xl rounded-2xl border-l-8 border-yoto bg-white/95 p-5 text-lg italic text-ink">&ldquo;{c.hook}&rdquo;</blockquote>
          <div className="mt-6 flex flex-wrap gap-2">
            {[`${c.hours} hours`, `${n} modules`, "70% hands-on", "Reverse-engineering method", "Capstone + certificate"].map((f) => (
              <span key={f} className="chip bg-white/20 text-white">
                {f}
              </span>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <DownloadButton slug={c.slug} title={`${c.title} · ${c.hours}h TOC`} source="course-hero" label="Download colourful TOC (PDF)" className="btn btn-yellow" />
            <WhatsAppButton source="course-hero" topic="course" course={`${c.title} (${c.hours}h)`} label="WhatsApp: batch dates & fees" />
            <a href={mailto(`Enquiry: ${c.title} (${c.hours}h)`, `Hi Srinivasan,\n\nI'm interested in the ${c.title} program for: (myself / my team / my college).\n\n`)} className="btn btn-ghost">
              Enquire for my team / campus
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-6 px-4 py-14 lg:grid-cols-3">
        {[
          ["Who it's for", c.audience],
          ["Format", c.format],
          ["Prerequisites", c.prerequisites],
        ].map(([k, v], i) => (
          <div key={k} className="card border-l-8 p-6" style={{ borderColor: mix(c.colors[0], c.colors[1], i / 2) }}>
            <p className="text-xs font-bold uppercase tracking-widest text-slate-500">{k}</p>
            <p className="mt-2 font-semibold text-ink">{v}</p>
          </div>
        ))}
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-4 lg:grid-cols-2">
        <div>
          <h2 className="font-display text-3xl font-extrabold text-ink">What you&apos;ll be able to do</h2>
          <ul className="mt-5 space-y-3">
            {c.outcomes.map((o) => (
              <li key={o} className="flex gap-3">
                <CheckCircle2 className="mt-0.5 shrink-0" style={{ color: c.colors[0] }} /> <span className="text-slate-700">{o}</span>
              </li>
            ))}
          </ul>
          <h3 className="mt-8 font-display text-xl font-extrabold text-ink">Career roles this unlocks</h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {c.roles.map((r) => (
              <Link key={r} href="/careers" className="chip text-white" style={grad(c.colors)}>
                {r}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h2 className="font-display text-3xl font-extrabold text-ink">Hour map</h2>
          <div className="mt-5 flex overflow-hidden rounded-2xl">
            {c.modules.map((m, i) => (
              <div key={m.no} className="py-4 text-center text-xs font-bold text-white" style={{ width: `${(m.hours / c.hours) * 100}%`, background: mix(c.colors[0], c.colors[1], i / Math.max(1, n - 1)) }} title={m.title}>
                M{m.no}
                <br />
                {m.hours}h
              </div>
            ))}
          </div>
          <h3 className="mt-8 font-display text-xl font-extrabold text-ink">Tools & stack</h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {c.tools.map((t, i) => (
              <span key={t} className="chip text-white" style={{ background: mix(c.colors[0], c.colors[1], i / Math.max(1, c.tools.length - 1)) }}>
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-display text-4xl font-extrabold text-ink">
            Detailed table of contents <span className="grad-text">· {c.hours} hours</span>
          </h2>
          <DownloadButton slug={c.slug} title={`${c.title} · ${c.hours}h TOC`} source="course-toc" label="Save as PDF" className="btn btn-primary !py-2.5 text-sm" />
        </div>
        <div className="mt-8 space-y-4">
          {c.modules.map((m, i) => {
            const col = mix(c.colors[0], c.colors[1], i / Math.max(1, n - 1));
            return (
              <details key={m.no} className="card overflow-hidden" open={i < 2}>
                <summary className="flex items-center gap-4 p-5 text-white" style={{ background: col }}>
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white/25 font-display text-xl font-extrabold">{m.no}</span>
                  <span className="flex-1 font-display text-xl font-extrabold">{m.title}</span>
                  <span className="chip bg-white/25">{m.hours}h</span>
                </summary>
                <div className="grid gap-4 p-6 md:grid-cols-2">
                  <div className="rounded-2xl bg-violet-50 p-4 md:col-span-2">
                    <p className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-violet-700">
                      <Search size={14} /> Reverse-engineer first
                    </p>
                    <p className="mt-1 text-slate-700">{m.startFrom}</p>
                  </div>
                  <ul className="space-y-1.5 md:col-span-2">
                    {m.topics.map((t) => (
                      <li key={t} className="flex gap-2 text-slate-700">
                        <span className="mt-2 h-2 w-2 shrink-0 rounded-full" style={{ background: col }} /> {t}
                      </li>
                    ))}
                  </ul>
                  <div className="rounded-2xl bg-emerald-50 p-4">
                    <p className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-emerald-700">
                      <FlaskConical size={14} /> Hands-on lab
                    </p>
                    <p className="mt-1 text-sm text-slate-700">{m.lab}</p>
                  </div>
                  <div className="rounded-2xl bg-rose-50 p-4">
                    <p className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-rose-700">
                      <Bomb size={14} /> Break it & fix it
                    </p>
                    <p className="mt-1 text-sm text-slate-700">{m.breakIt}</p>
                  </div>
                  <div className="rounded-2xl bg-amber-50 p-4 md:col-span-2">
                    <p className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-amber-700">
                      <PackageCheck size={14} /> Deliverable
                    </p>
                    <p className="mt-1 text-sm text-slate-700">{m.deliverable}</p>
                  </div>
                </div>
              </details>
            );
          })}
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="card p-6">
            <h3 className="font-display text-2xl font-extrabold text-ink">⭐ Capstone options</h3>
            <ul className="mt-3 space-y-2">
              {c.capstones.map((x) => (
                <li key={x} className="text-slate-700">
                  ★ {x}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl p-6 text-white" style={grad(c.colors)}>
            <h3 className="font-display text-2xl font-extrabold">🎓 Certification</h3>
            <p className="mt-3">{c.certification}</p>
            <p className="mt-4 text-sm opacity-90">Corporate batches · Campus FDPs · Open cohorts · 1:1 mentoring</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4">
        <TrainerCard accent={c.colors} context={c.title} />
      </section>
    </>
  );
}
