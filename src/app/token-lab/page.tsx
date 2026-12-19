import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, FileText, Network } from "lucide-react";
import bench from "@/data/benchmark.json";
import { mailto } from "@/lib/site";

export const metadata: Metadata = {
  title: "Graphify Token Lab · Normal vs Graph-Scoped Context Benchmark",
  description:
    "A measured case study: the One Yoto AI mentor answers from a Graphify knowledge graph instead of the full website content, with the same facts and about 20× fewer prompt tokens. Includes the per-question data and the codebase comparison.",
  alternates: { canonical: "/token-lab" },
};

const n = (x: number) => x.toLocaleString("en-IN");

export default function TokenLab() {
  const a = bench.assistant;
  const c = bench.codebase;
  const maxQ = Math.max(...a.questions.map((q) => q.normalTokens));
  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-950 via-violet-900 to-fuchsia-800 text-white">
        <div className="blob right-0 top-0 h-80 w-80 bg-cyan-400" />
        <div className="blob bottom-0 left-10 h-64 w-64 bg-pink-500" />
        <div className="relative mx-auto max-w-7xl px-4 py-16">
          <p className="chip bg-white/15 text-cyan-200">⚗️ Token Lab · measured, not guessed</p>
          <h1 className="mt-4 max-w-4xl font-display text-4xl sm:text-5xl font-extrabold leading-tight md:text-6xl">
            Normal context vs <span className="text-emerald-300">Graphify</span>: same answers, a fraction of the tokens.
          </h1>
          <p className="mt-4 max-w-3xl text-lg text-indigo-100">
            I rebuilt this website&apos;s knowledge (8 course TOCs, careers research, profile and the oneyoto.in content) as a corpus, ran{" "}
            <a href="https://github.com/Graphify-Labs/graphify" target="_blank" rel="noopener" className="font-bold underline">
              Graphify
            </a>{" "}
            on it, and made the AI mentor answer two ways. Here are the numbers.
          </p>
          <div className="mt-10 grid gap-4 md:grid-cols-4">
            {[
              [n(a.avgNormal), "avg prompt tokens, Normal", "bg-rose-500/30"],
              [n(a.avgGraphify), "avg prompt tokens, Graphify", "bg-emerald-500/30"],
              [`${a.reductionX}×`, `fewer tokens (${a.savedPct}% saved)`, "bg-yoto text-ink"],
              [`${a.factCoverageGraphify}%`, `answer facts retrieved (Normal: ${a.factCoverageNormal}%)`, "bg-cyan-400/30"],
            ].map(([v, l, cls]) => (
              <div key={l} className={`rounded-3xl p-6 ${cls}`}>
                <p className="font-display text-4xl font-extrabold">{v}</p>
                <p className="mt-1 text-sm font-semibold opacity-90">{l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14">
        <h2 className="font-display text-3xl font-extrabold text-ink">How the two pipelines differ</h2>
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <div className="card border-t-8 border-rose-400 p-6">
            <p className="flex items-center gap-2 font-display text-xl font-extrabold text-rose-600">
              <FileText /> Normal mode (full-context)
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-2 text-sm font-bold">
              {["Question", "classify", `Whole knowledge base (${n(a.fullContextTokens)} tok)`, "Groq LLM", "Answer + CTA"].map((s, i, arr) => (
                <span key={s} className="flex items-center gap-2">
                  <span className="rounded-xl bg-rose-100 px-3 py-2 text-rose-800">{s}</span>
                  {i < arr.length - 1 && <ArrowRight size={14} className="text-slate-400" />}
                </span>
              ))}
            </div>
            <p className="mt-4 text-sm text-slate-600">Simple and robust, but every question pays for the entire site. On Groq&apos;s free tier, prompts this size often hit the tokens-per-minute limit.</p>
          </div>
          <div className="card border-t-8 border-emerald-400 p-6">
            <p className="flex items-center gap-2 font-display text-xl font-extrabold text-emerald-600">
              <Network /> Graphify mode (graph-scoped)
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-2 text-sm font-bold">
              {["Question", "classify", "Seed nodes", "1-hop graph walk", "Top sections (≤1,100 tok)", "Groq LLM", "Answer + CTA"].map((s, i, arr) => (
                <span key={s} className="flex items-center gap-2">
                  <span className="rounded-xl bg-emerald-100 px-3 py-2 text-emerald-800">{s}</span>
                  {i < arr.length - 1 && <ArrowRight size={14} className="text-slate-400" />}
                </span>
              ))}
            </div>
            <p className="mt-4 text-sm text-slate-600">
              Graphify built a graph of <b>{bench.graph.graphNodes} nodes / {bench.graph.graphEdges} edges</b> across {bench.graph.communities} communities with <b>0 LLM tokens</b>. The agent seeds on matching headings, walks one hop, and sends only those sections. This is the same flow as <code>graphify query</code> → <code>graphify section</code>.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4">
        <h2 className="font-display text-3xl font-extrabold text-ink">Per-question prompt tokens</h2>
        <p className="mt-1 text-sm text-slate-500">12 real visitor questions · tokenizer: {bench.tokenizer}</p>
        <div className="card mt-6 space-y-5 p-6">
          {a.questions.map((q) => (
            <div key={q.question}>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-semibold text-ink">{q.question}</p>
                <p className="chip bg-emerald-100 text-emerald-700">−{q.savedPct}%</p>
              </div>
              <div className="mt-2 space-y-1">
                <div className="flex items-center gap-2">
                  <div className="h-4 rounded-full bg-gradient-to-r from-rose-500 to-orange-400" style={{ width: `${(q.normalTokens / maxQ) * 85}%` }} />
                  <span className="text-xs font-bold text-rose-600">{n(q.normalTokens)}</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-4 rounded-full bg-gradient-to-r from-emerald-500 to-cyan-400" style={{ width: `${Math.max(1.5, (q.graphifyTokens / maxQ) * 85)}%` }} />
                  <span className="text-xs font-bold text-emerald-600">
                    {n(q.graphifyTokens)} <span className="font-normal text-slate-400">· CLI path {n(q.graphifyCliTokens)}</span>
                  </span>
                </div>
              </div>
              <p className="mt-1 text-xs text-slate-500">Sections sent: {q.sections.join(" · ")}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-6 px-4 py-14 lg:grid-cols-2">
        <div className="card p-6">
          <h2 className="font-display text-2xl font-extrabold text-ink">💸 What it means at 10,000 chats a month</h2>
          <div className="mt-4 grid grid-cols-2 gap-3 text-center">
            <div className="rounded-2xl bg-rose-50 p-4">
              <p className="text-xs font-bold uppercase text-rose-600">Normal</p>
              <p className="font-display text-3xl font-extrabold text-ink">₹{n(a.monthly10k.normal.inr)}</p>
              <p className="text-xs text-slate-500">${a.monthly10k.normal.usd} input cost</p>
            </div>
            <div className="rounded-2xl bg-emerald-50 p-4">
              <p className="text-xs font-bold uppercase text-emerald-600">Graphify</p>
              <p className="font-display text-3xl font-extrabold text-ink">₹{n(a.monthly10k.graphify.inr)}</p>
              <p className="text-xs text-slate-500">${a.monthly10k.graphify.usd} input cost</p>
            </div>
          </div>
          <p className="mt-3 text-xs text-slate-500">{bench.pricing.note} At ${bench.pricing.usdPerMillionInput}/1M input tokens, ₹{bench.pricing.usdInr}/USD. The bigger win is latency and staying under free-tier per-minute limits.</p>
        </div>
        <div className="card p-6">
          <h2 className="font-display text-2xl font-extrabold text-ink">🧑‍💻 Developer side: an AI coding agent on this codebase</h2>
          <p className="mt-2 text-sm text-slate-600">
            Graphify also mapped this app&apos;s own source ({c.files} files → {c.graphNodes} nodes / {c.graphEdges} edges, AST only). A coding agent that reads every file pays <b>{n(c.fullReadTokens)} tokens</b>. A targeted <code>graphify query</code> answers a code question in <b>~{n(c.avgGraphify)} tokens</b> on average.
          </p>
          <ul className="mt-3 space-y-1 text-sm">
            {c.questions.map((q) => (
              <li key={q.question} className="flex justify-between gap-3 border-b border-slate-100 py-1">
                <span className="text-slate-700">&ldquo;{q.question}&rdquo;</span>
                <span className="shrink-0 font-bold text-emerald-600">
                  {n(q.normalTokens)} → {n(q.graphifyTokens)}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4">
        <div className="rounded-[2rem] bg-ink p-8 text-white md:p-10">
          <h2 className="font-display text-3xl font-extrabold">Reproduce it yourself</h2>
          <pre className="mt-4 overflow-x-auto rounded-2xl bg-black/40 p-5 text-sm text-emerald-200">{`uv tool install graphifyy          # Graphify CLI
npm run corpus                     # site knowledge -> content/corpus/*.md
npm run graphify                   # graphify update content/corpus + runtime index
npm run benchmark                  # writes src/data/benchmark.json`}</pre>
          <p className="mt-4 text-indigo-200">
            Honest caveats: counts use the cl100k tokenizer (Groq shows exact per-model counts live in the{" "}
            <Link href="/assistant" className="font-bold text-yoto underline">
              AI mentor
            </Link>
            ). &ldquo;Fact coverage&rdquo; checks that expected facts are present in the retrieved context, which is a proxy for answer quality, not a replacement for an eval suite.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/assistant" className="btn btn-yellow">
              Try it live with your Groq key <ArrowRight size={18} />
            </Link>
            <a href={mailto("Token & cost optimisation audit for our AI app")} className="btn bg-white text-ink">
              Audit my company&apos;s AI token costs
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
