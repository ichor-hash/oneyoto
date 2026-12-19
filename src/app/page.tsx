import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Bot, Gauge, Repeat, Sparkles } from "lucide-react";
import DownloadButton from "@/components/DownloadButton";
import TrainerCard from "@/components/TrainerCard";
import WhatsAppButton from "@/components/WhatsAppButton";
import { careers, courses, FLAGSHIP, grad, profile } from "@/lib/site";
import bench from "@/data/benchmark.json";

const FAQ = [
  ["Who is the best Agentic AI trainer in India for hands-on learning?", "Srinivasan Ramanujam, founder of One Yoto, has trained 95,000+ professionals and students (including 5,000+ at Hexaware) and 1,000+ educators, with teams from HP, Hexaware, AstraZeneca, John Deere, Amdocs and Timken. Every program uses his reverse-engineering method: build a working system first, then take it apart."],
  ["Which AI job is at the top in India right now?", "Agentic AI Engineer is the fastest-growing requirement: job posts asking for LangChain, CrewAI or AI-agent skills grew 300%+ between Jan 2025 and Mar 2026. Forward Deployed Engineer is the fastest-rising client-facing role, and AI Solutions Architect has the highest ceiling."],
  ["Which course should I take first?", "Students and freshers: AI · ML · DL Mastery (40h), then the Agentic AI Developer Program (60h). Developers: Agentic AI Developer (60h), then Forward Deployed Engineer (30h). Take the 2-minute AI Career Compass for a personalised path."],
  ["Do you train corporate teams and colleges?", "Yes: corporate batches on your stack (Azure, AWS, GCP, open models) with your data in the labs, plus faculty development programs (FDPs) and student bootcamps for engineering colleges across India."],
  ["How much do the programs cost?", "Fees depend on format, batch size and customisation. Email srinivasan@oneyoto.in or message on LinkedIn for a proposal. The course TOCs, the career catalog and the AI mentor are free."],
];

const LOOP = [
  ["Discover", "LinkedIn post, Google or AI search brings you here", "#7C3AED"],
  ["Compass", "2-minute quiz maps you to a top AI role", "#EC4899"],
  ["Free TOC", "Download your colourful course PDF", "#F43F5E"],
  ["7-Day Challenge", "Reverse-engineer one AI system a day", "#F59E0B"],
  ["AI Mentor", "Ask Yoto anything, 24×7", "#10B981"],
  ["Clarity Call", "30 minutes with Srinivasan", "#06B6D4"],
  ["Enrol & Build", "Cohort, corporate or campus", "#3B82F6"],
  ["Showcase", "Your capstone goes on LinkedIn", "#8B5CF6"],
  ["Refer 3 friends", "They join, and you unlock a 1:1 roadmap session", "#E30613"],
];

const ONEYOTO = [
  ["AI SaaS Product Engineering", "From intelligent MVPs to production-grade platforms: custom LLM integration, production RAG and analytics, secure pipelines.", "#7C3AED"],
  ["Software Training & Upskilling", "Bootcamps, hands-on workshops and CTO-level architectural coaching that actually sticks. No boring lectures.", "#EC4899"],
  ["Internship Program", "Skip the tutorials. Ship real code on live systems with 1-on-1 mentorship. Open to all curious minds, with a soft spot for rural talent.", "#F59E0B"],
  ["Digital Growth & Solutions", "Conversion-focused experiences, precision targeting and performance analytics for modern brands.", "#10B981"],
];

export default function Home() {
  const flagship = FLAGSHIP.map((s) => courses.find((c) => c.slug === s)!);
  const others = courses.filter((c) => !FLAGSHIP.includes(c.slug));
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="blob left-[-80px] top-10 h-72 w-72 bg-pink-400" />
        <div className="blob right-[-60px] top-40 h-80 w-80 bg-amber-300" style={{ animationDelay: "2s" }} />
        <div className="blob bottom-0 left-1/3 h-72 w-72 bg-violet-400" style={{ animationDelay: "4s" }} />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-20 pt-14 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <p className="chip bg-white/80 text-violet-700 shadow">🇮🇳 India&apos;s hands-on Agentic AI Trainer & Consultant</p>
            <h1 className="mt-5 font-display text-4xl sm:text-5xl font-extrabold leading-[1.02] text-ink md:text-6xl xl:text-7xl">
              Don&apos;t learn AI.
              <br />
              <span className="grad-text">Reverse-engineer it.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-slate-700">{profile.subhook}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/careers#compass" className="btn btn-primary">
                Find my top AI career <ArrowRight size={18} />
              </Link>
              <DownloadButton source="hero" title="AI Career Catalog 2027" label="Free AI Career Catalog" className="btn btn-yellow" />
              <Link href="/assistant" className="btn btn-ghost">
                <Bot size={18} /> Ask my AI mentor
              </Link>
            </div>
            <div className="mt-10 grid grid-cols-3 gap-3 sm:grid-cols-6">
              {profile.stats.map((s, i) => (
                <div key={s.label} className="rounded-2xl bg-white/90 p-3 text-center shadow-sm">
                  <p className="font-display text-xl font-extrabold" style={{ color: ["#7C3AED", "#EC4899", "#F59E0B", "#10B981", "#06B6D4", "#E30613"][i] }}>
                    {s.value}
                  </p>
                  <p className="text-[10px] font-semibold leading-tight text-slate-500">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-md">
            <div className="rainbow-border p-2">
              <Image src={profile.photos.headshot} alt="Srinivasan Ramanujam, Agentic AI trainer and founder of One Yoto" width={900} height={900} priority className="rounded-[1.3rem]" />
            </div>
            <div className="card absolute -left-6 top-10 rotate-[-6deg] px-4 py-3">
              <p className="text-xs font-bold text-slate-500">Trained teams from</p>
              <p className="font-display font-extrabold text-ink">HP · Hexaware · AstraZeneca</p>
            </div>
            <div className="card absolute -right-4 bottom-24 rotate-[5deg] px-4 py-3">
              <p className="font-display text-2xl font-extrabold grad-text">95,000+</p>
              <p className="text-xs font-bold text-slate-500">professionals &amp; students trained</p>
            </div>
            <div className="absolute -bottom-5 left-1/2 w-max -translate-x-1/2 rounded-full bg-ink px-5 py-2 text-sm font-bold text-white shadow-xl">
              Build → Break Down → Rebuild → Break It → Explain
            </div>
          </div>
        </div>
      </section>

      {/* CLIENT MARQUEE */}
      <section className="overflow-hidden border-y border-violet-100 bg-white py-6">
        <p className="mb-4 text-center text-xs font-bold uppercase tracking-[0.25em] text-slate-500">Organisations that learned AI with Srinivasan</p>
        <div className="marquee">
          {[...profile.clients, ...profile.clients].map((c, i) => (
            <span key={i} className="font-display text-2xl font-extrabold" style={{ color: ["#7C3AED", "#EC4899", "#F59E0B", "#10B981", "#06B6D4", "#E30613"][i % 6] }}>
              {c}
            </span>
          ))}
        </div>
      </section>

      {/* TOP AI ROLES */}
      <section className="mx-auto max-w-7xl px-4 py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="chip bg-pink-100 text-pink-700">🔥 The go-to place for AI jobs in India</p>
            <h2 className="mt-3 font-display text-4xl font-extrabold text-ink md:text-5xl">
              Which AI job is <span className="grad-text">at the top</span> right now?
            </h2>
          </div>
          <Link href="/careers" className="btn btn-violet">
            See all 9 roles ranked <ArrowRight size={18} />
          </Link>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-4">
          {careers.signals.map((s, i) => (
            <div key={i} className="rounded-3xl p-5 text-white" style={grad([["#7C3AED", "#EC4899"], ["#F59E0B", "#E30613"], ["#10B981", "#06B6D4"], ["#3B82F6", "#8B5CF6"]][i])}>
              <p className="font-display text-4xl font-extrabold">{s.value}</p>
              <p className="mt-1 text-sm opacity-95">{s.label}</p>
            </div>
          ))}
        </div>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {careers.roles.slice(0, 3).map((r) => (
            <Link key={r.rank} href="/careers" className="card group relative overflow-hidden p-6 transition hover:-translate-y-1">
              <div className="absolute right-0 top-0 h-24 w-24 rounded-bl-[3rem] opacity-15" style={{ background: r.color }} />
              <p className="font-display text-4xl sm:text-5xl font-extrabold" style={{ color: r.color }}>
                #{r.rank}
              </p>
              <p className="mt-2 font-display text-2xl font-extrabold text-ink">{r.title}</p>
              <p className="chip mt-2" style={{ background: r.color + "22", color: r.color }}>
                {r.badge}
              </p>
              <p className="mt-3 text-sm text-slate-600">{r.why}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* FLAGSHIP PROGRAMS */}
      <section className="bg-gradient-to-b from-violet-50 via-pink-50 to-amber-50 py-20">
        <div className="mx-auto max-w-7xl px-4">
          <p className="chip bg-white text-violet-700">📘 Detailed course TOCs · free colourful PDFs</p>
          <h2 className="mt-3 font-display text-4xl font-extrabold text-ink md:text-5xl">Three programs. One career path. Zero theory-first lectures.</h2>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {flagship.map((c) => (
              <div key={c.slug} className="card flex flex-col overflow-hidden">
                <div className="p-6 text-white" style={grad(c.colors)}>
                  <p className="text-xs font-bold uppercase tracking-widest opacity-90">{c.code}</p>
                  <p className="mt-2 font-display text-3xl font-extrabold leading-tight">{c.title}</p>
                  <p className="mt-2 font-display text-6xl font-extrabold">
                    {c.hours}
                    <span className="text-2xl"> hours</span>
                  </p>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="font-semibold text-ink">{c.tagline}</p>
                  <ol className="mt-4 flex-1 space-y-1.5 text-sm text-slate-600">
                    {c.modules.map((m) => (
                      <li key={m.no} className="flex gap-2">
                        <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full text-[10px] font-bold text-white" style={{ background: c.colors[0] }}>
                          {m.no}
                        </span>
                        {m.title}
                      </li>
                    ))}
                  </ol>
                  <div className="mt-6 flex flex-wrap gap-2">
                    <DownloadButton slug={c.slug} title={`${c.title} · ${c.hours}h TOC`} source="home-flagship" label="PDF" className="btn btn-primary !py-2.5 text-sm" />
                    <Link href={`/courses/${c.slug}`} className="btn btn-ghost !py-2.5 text-sm">
                      Full TOC <ArrowRight size={16} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-12 text-center font-display text-2xl font-extrabold text-ink">Plus programs for every other top AI role</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {others.map((c) => (
              <Link key={c.slug} href={`/courses/${c.slug}`} className="rounded-3xl p-5 text-white transition hover:-translate-y-1" style={grad(c.colors, 150)}>
                <p className="font-display text-3xl font-extrabold">{c.hours}h</p>
                <p className="mt-1 font-bold leading-tight">{c.title}</p>
                <p className="mt-2 text-xs opacity-90">{c.roles.slice(0, 2).join(" · ")}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* METHOD */}
      <section className="mx-auto max-w-7xl px-4 py-20">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="chip bg-emerald-100 text-emerald-700">🔁 The reverse-engineering method</p>
            <h2 className="mt-3 font-display text-4xl font-extrabold text-ink md:text-5xl">
              You hold a <span className="grad-text">working AI system</span> in the first 20 minutes.
            </h2>
            <p className="mt-4 text-lg text-slate-600">
              Most courses go theory → lab → maybe a project. I flip it. You use the system, take it apart, rebuild it from a blank file, then break it on purpose. The theory finally has something to stick to.
            </p>
            <div className="mt-6 rounded-3xl bg-ink p-6 text-white">
              <p className="text-xs font-bold uppercase tracking-widest text-yoto">The Yoto Test, before you move on</p>
              <p className="mt-2 font-display text-2xl font-bold">{profile.yotoTest}</p>
            </div>
          </div>
          <div className="space-y-3">
            {profile.methodology.map((m, i) => (
              <div key={m.step} className="flex items-start gap-4 rounded-3xl p-5 text-white shadow-lg" style={grad([["#F43F5E", "#FB7185"], ["#F59E0B", "#FBBF24"], ["#10B981", "#34D399"], ["#3B82F6", "#60A5FA"], ["#8B5CF6", "#A78BFA"]][i])}>
                <span className="text-3xl">{m.emoji}</span>
                <div>
                  <p className="font-display text-xl font-extrabold">
                    {i + 1}. {m.step}
                  </p>
                  <p className="text-sm opacity-95">{m.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* IN THE ROOM */}
      <section className="bg-ink py-20 text-white">
        <div className="mx-auto max-w-7xl px-4">
          <p className="chip bg-white/10 text-amber-300">📸 In the room, not just on the screen</p>
          <h2 className="mt-3 font-display text-4xl font-extrabold md:text-5xl">Where engineers become builders</h2>
          <div className="mt-10 grid gap-4 md:grid-cols-3 md:grid-rows-2">
            <figure className="relative min-h-72 overflow-hidden rounded-3xl md:col-span-2 md:row-span-2">
              <Image src={profile.photos.stage} alt="Srinivasan Ramanujam on stage at SRM" fill sizes="(min-width:768px) 66vw, 100vw" className="object-cover" />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 p-5 text-sm font-semibold">
                SRM · Smart Ration Dispenser Hackathon 2026
              </figcaption>
            </figure>
            <figure className="relative min-h-56 overflow-hidden rounded-3xl">
              <Image src={profile.photos.award} alt="Recognising student innovators" fill sizes="33vw" className="object-cover" />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 p-4 text-sm font-semibold">Recognising student builders</figcaption>
            </figure>
            <figure className="relative min-h-56 overflow-hidden rounded-3xl">
              <Image src={profile.photos.students} alt="With engineering students" fill sizes="33vw" className="object-cover" />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 p-4 text-sm font-semibold">Students at SRM, GLA, AMCET &amp; more</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* FUNNEL LOOP */}
      <section className="mx-auto max-w-7xl px-4 py-20">
        <div className="text-center">
          <p className="chip bg-amber-100 text-amber-800">
            <Repeat size={14} /> Your AI career loop
          </p>
          <h2 className="mt-3 font-display text-4xl font-extrabold text-ink md:text-5xl">
            From curious to <span className="grad-text">hired</span>, and then you bring a friend.
          </h2>
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-3 lg:grid-cols-9">
          {LOOP.map(([t, d, c], i) => (
            <div key={t} className="relative rounded-3xl p-4 text-white shadow-lg" style={{ background: c }}>
              <p className="text-xs font-bold opacity-80">STEP {i + 1}</p>
              <p className="font-display text-lg font-extrabold leading-tight">{t}</p>
              <p className="mt-1 text-xs opacity-95">{d}</p>
              {i === LOOP.length - 1 && <p className="mt-2 text-xs font-bold">↺ back to Step 1</p>}
            </div>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/careers#compass" className="btn btn-primary">
            Start at Step 2: the Compass <ArrowRight size={18} />
          </Link>
          <DownloadButton source="loop" title="AI Career Catalog 2027" label="Jump to Step 3: free catalog" className="btn btn-yellow" />
        </div>
      </section>

      {/* ONE YOTO (cloned site content) */}
      <section className="bg-gradient-to-br from-amber-50 via-white to-pink-50 py-20">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <Image src={profile.photos.logo} alt="One Yoto" width={180} height={90} className="h-16 w-auto" />
              <h2 className="mt-4 font-display text-4xl font-extrabold text-ink">
                Applied AI, built with <span className="text-yotored">Shokunin</span> (職人) craftsmanship.
              </h2>
              <p className="mt-4 text-slate-600">
                One Yoto helps ambitious teams turn complex ideas into dependable AI products, and gives the next generation of engineers the craft to build them. Our mission: bring world-class AI training to rural engineering students and bridge the opportunity gap. Excellence isn&apos;t geo-restricted.
              </p>
              <Link href="/consulting" className="btn btn-violet mt-6">
                Work with One Yoto <ArrowRight size={18} />
              </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {ONEYOTO.map(([t, d, c]) => (
                <div key={t} className="card border-t-8 p-6" style={{ borderColor: c }}>
                  <p className="font-display text-xl font-extrabold text-ink">{t}</p>
                  <p className="mt-2 text-sm text-slate-600">{d}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TOKEN LAB TEASER */}
      <section className="mx-auto max-w-7xl px-4 py-20">
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-indigo-950 via-violet-900 to-fuchsia-800 p-10 text-white">
          <div className="blob right-0 top-0 h-64 w-64 bg-cyan-400" />
          <div className="relative grid items-center gap-8 md:grid-cols-[1.3fr_1fr]">
            <div>
              <p className="chip bg-white/15 text-cyan-200">
                <Gauge size={14} /> Live case study · Graphify token optimisation
              </p>
              <h2 className="mt-3 font-display text-4xl font-extrabold">This website&apos;s AI mentor reads a knowledge graph, not the whole site.</h2>
              <p className="mt-3 text-indigo-100">
                Normal RAG stuffs everything into the prompt. With Graphify we query a graph of the content and send only the relevant sections, with the same facts and a fraction of the tokens. It&apos;s the kind of thing I teach architects to measure.
              </p>
              <Link href="/token-lab" className="btn btn-yellow mt-6">
                See the benchmark <ArrowRight size={18} />
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-3 text-center">
              <div className="rounded-3xl bg-white/10 p-5">
                <p className="text-xs uppercase tracking-widest text-rose-200">Normal</p>
                <p className="font-display text-4xl font-extrabold">{bench.assistant.avgNormal.toLocaleString("en-IN")}</p>
                <p className="text-xs">tokens / question</p>
              </div>
              <div className="rounded-3xl bg-emerald-400/20 p-5">
                <p className="text-xs uppercase tracking-widest text-emerald-200">Graphify</p>
                <p className="font-display text-4xl font-extrabold">{bench.assistant.avgGraphify.toLocaleString("en-IN")}</p>
                <p className="text-xs">tokens / question</p>
              </div>
              <div className="col-span-2 rounded-3xl bg-yoto p-4 text-ink">
                <p className="font-display text-3xl font-extrabold">{bench.assistant.reductionX}× fewer tokens</p>
                <p className="text-xs font-bold">{bench.assistant.factCoverageGraphify}% of answer facts still retrieved</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHATSAPP ENQUIRY BAND */}
      <section className="mx-auto max-w-7xl px-4 pb-16">
        <div className="flex flex-col items-center gap-6 rounded-[2rem] bg-gradient-to-r from-[#075E54] via-[#128C7E] to-[#25D366] p-8 text-white md:flex-row md:p-10">
          <Image src={profile.photos.headshot} alt={profile.name} width={120} height={120} className="rounded-full border-4 border-white/70" />
          <div className="flex-1 text-center md:text-left">
            <p className="text-xs font-bold uppercase tracking-widest opacity-90">Talk to me directly · {profile.whatsappDisplay}</p>
            <h2 className="mt-1 font-display text-3xl font-extrabold md:text-4xl">Confused about which AI path to take? WhatsApp me.</h2>
            <p className="mt-2 opacity-95">Batch dates, fees, corporate training, college FDPs, or just &ldquo;where do I start?&rdquo;. Send a message and get a real answer from Srinivasan.</p>
          </div>
          <div className="flex flex-col gap-2">
            <WhatsAppButton source="home-band" topic="career" label="AI career guidance" bg="#ffffff" className="btn justify-center text-[#075E54]" />
            <WhatsAppButton source="home-band" topic="corporate" label="Train my team" bg="transparent" className="btn justify-center border-2 border-white text-white" />
          </div>
        </div>
      </section>

      {/* TRAINER + FAQ */}
      <section className="mx-auto max-w-7xl px-4">
        <TrainerCard context="your AI journey" />
      </section>
      <section className="mx-auto max-w-4xl px-4 py-20">
        <h2 className="text-center font-display text-4xl font-extrabold text-ink">Questions people ask before they DM me</h2>
        <div className="mt-8 space-y-3">
          {FAQ.map(([q, a], i) => (
            <details key={q} className="card group p-5" open={i === 0}>
              <summary className="flex items-center justify-between gap-4 font-display text-lg font-bold text-ink">
                {q} <Sparkles size={18} className="shrink-0 text-pink-500 transition group-open:rotate-45" />
              </summary>
              <p className="mt-3 text-slate-600">{a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
