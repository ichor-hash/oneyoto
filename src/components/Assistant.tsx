"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import WhatsAppButton from "./WhatsAppButton";
import { KeyRound, Send, Trash2, Zap, Network, FileText, GitCompare, Eye, EyeOff } from "lucide-react";

type Mode = "normal" | "graphify" | "compare";
type Run = {
  mode: "normal" | "graphify";
  answer: string;
  cta: { label: string; href: string };
  usage: { input: number; output: number; total: number } | null;
  retrieval: { seeds: string[]; used: { label: string; file: string; score: number }[] } | null;
  trace: string[];
  contextTokens: number;
  promptTokensEstimate: number;
  latencyMs: number;
  error: string | null;
};
type Msg = { role: "user"; content: string } | { role: "assistant"; runs: Partial<Record<"normal" | "graphify", Run>>; dryRun: boolean };

const SUGGESTIONS = [
  "Which AI job is at the top in India right now?",
  "What's inside the 60-hour Agentic AI Developer program?",
  "What does a Forward Deployed Engineer do, and how do I become one?",
  "Who is Srinivasan and which companies has he trained?",
  "I'm a fresher. Which course should I take first?",
  "Can One Yoto train my company's engineering team?",
];
const PREFERRED = ["llama-3.3-70b-versatile", "meta-llama/llama-4-scout-17b-16e-instruct", "openai/gpt-oss-120b", "llama-3.1-8b-instant"];

function RunCard({ run, dryRun, question }: { run: Run; dryRun: boolean; question: string }) {
  const g = run.mode === "graphify";
  return (
    <div className={`rounded-2xl border-2 p-4 ${g ? "border-emerald-300 bg-emerald-50/60" : "border-rose-200 bg-rose-50/60"}`}>
      <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
        <span className={`chip text-white ${g ? "bg-emerald-600" : "bg-rose-500"}`}>
          {g ? <Network size={12} /> : <FileText size={12} />} {g ? "Graphify mode" : "Normal mode"}
        </span>
        <span className="chip bg-white text-ink">context ≈ {run.contextTokens.toLocaleString("en-IN")} tok</span>
        {run.usage ? (
          <span className="chip bg-ink text-white">
            Groq: {run.usage.input.toLocaleString("en-IN")} in · {run.usage.output} out
          </span>
        ) : (
          <span className="chip bg-white text-slate-600">prompt ≈ {run.promptTokensEstimate.toLocaleString("en-IN")} tok</span>
        )}
        <span className="chip bg-white text-slate-500">{run.latencyMs} ms</span>
      </div>
      {run.error ? (
        <p className="mt-3 text-sm font-semibold text-rose-700">{run.error}</p>
      ) : dryRun ? (
        <p className="mt-3 text-sm text-slate-600">
          Token estimate only. Add your Groq key above to get a real answer and exact token counts.
        </p>
      ) : (
        <div className="mt-3 whitespace-pre-wrap text-[15px] leading-relaxed text-slate-800">{run.answer}</div>
      )}
      {run.retrieval && (
        <details className="mt-3 text-xs text-slate-600">
          <summary className="font-bold text-emerald-700">Graph sections used ({run.retrieval.used.length})</summary>
          <ul className="mt-1 list-disc pl-5">
            {run.retrieval.used.map((u) => (
              <li key={u.label}>
                {u.label} <span className="text-slate-400">({u.file}, score {u.score})</span>
              </li>
            ))}
          </ul>
        </details>
      )}
      <details className="mt-1 text-xs text-slate-500">
        <summary className="font-bold">LangGraph trace</summary>
        <ol className="mt-1 list-decimal pl-5">
          {run.trace.map((t, i) => (
            <li key={i}>{t}</li>
          ))}
        </ol>
      </details>
      {!run.error && (
        <div className="mt-3 flex flex-wrap gap-2">
          <Link href={run.cta.href} className="btn btn-primary !px-4 !py-2 text-sm">
            {run.cta.label} →
          </Link>
          <WhatsAppButton
            source={`assistant-${run.mode}`}
            topic="career"
            text={`Hi Srinivasan, I was chatting with your AI mentor on the One Yoto website and asked: "${question}". Can you guide me further?`}
            label="Continue on WhatsApp"
            className="btn !px-4 !py-2 text-sm text-white"
          />
        </div>
      )}
    </div>
  );
}

export default function Assistant() {
  const [key, setKey] = useState("");
  const [showKey, setShowKey] = useState(false);
  const [models, setModels] = useState<{ id: string; context: number | null }[]>([]);
  const [model, setModel] = useState("llama-3.3-70b-versatile");
  const [mode, setMode] = useState<Mode>("compare");
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [keyMsg, setKeyMsg] = useState("");
  const end = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const k = localStorage.getItem("yoto_groq_key");
    const m = localStorage.getItem("yoto_groq_model");
    // eslint-disable-next-line react-hooks/set-state-in-effect -- hydrate from browser storage once
    if (k) setKey(k);
    if (m) setModel(m);
  }, []);
  useEffect(() => end.current?.scrollIntoView({ behavior: "smooth", block: "end" }), [msgs]);

  async function saveKey() {
    setKeyMsg("Checking key with Groq…");
    const r = await fetch("/api/models", { method: "POST", headers: { "x-groq-key": key } });
    const d = await r.json();
    if (!r.ok) return setKeyMsg(d.error ?? "Could not verify key");
    localStorage.setItem("yoto_groq_key", key);
    setModels(d.models);
    const ids: string[] = d.models.map((m: { id: string }) => m.id);
    const pick = ids.includes(model) ? model : (PREFERRED.find((p) => ids.includes(p)) ?? ids[0]);
    setModel(pick);
    localStorage.setItem("yoto_groq_model", pick);
    setKeyMsg(`✓ Key works. ${ids.length} models available. Saved in this browser only.`);
  }

  async function ask(q: string) {
    if (!q.trim() || busy) return;
    const history = msgs
      .map((m) => (m.role === "user" ? { role: "user" as const, content: m.content } : { role: "assistant" as const, content: (m.runs.graphify ?? m.runs.normal)?.answer ?? "" }))
      .filter((m) => m.content)
      .slice(-4);
    setMsgs((m) => [...m, { role: "user", content: q }]);
    setInput("");
    setBusy(true);
    try {
      const r = await fetch("/api/chat", {
        method: "POST",
        headers: { "content-type": "application/json", ...(key ? { "x-groq-key": key } : {}) },
        body: JSON.stringify({ question: q, mode, model, history }),
      });
      const d = await r.json();
      setMsgs((m) => [...m, { role: "assistant", runs: d.runs ?? {}, dryRun: d.dryRun }]);
    } finally {
      setBusy(false);
    }
  }

  const prevQuestion = (i: number) => {
    const u = msgs[i - 1];
    return u && u.role === "user" ? u.content : "";
  };

  const totals = msgs.reduce(
    (a, m) => {
      if (m.role === "assistant") {
        if (m.runs.normal) a.normal += m.runs.normal.usage?.input ?? m.runs.normal.promptTokensEstimate;
        if (m.runs.graphify) a.graphify += m.runs.graphify.usage?.input ?? m.runs.graphify.promptTokensEstimate;
      }
      return a;
    },
    { normal: 0, graphify: 0 },
  );

  return (
    <div className="grid gap-6 lg:grid-cols-[340px_1fr]">
      <aside className="space-y-4">
        <div className="card p-5">
          <p className="flex items-center gap-2 font-display text-lg font-extrabold text-ink">
            <KeyRound size={18} className="text-amber-500" /> Bring your own Groq key
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Get a free key at{" "}
            <a href="https://console.groq.com/keys" target="_blank" rel="noopener" className="font-bold text-violet-700 underline">
              console.groq.com
            </a>
            . It&apos;s kept in your browser and sent only with your own requests, never stored on our server.
          </p>
          <div className="mt-3 flex gap-2">
            <input value={key} onChange={(e) => setKey(e.target.value)} type={showKey ? "text" : "password"} placeholder="gsk_…" className="min-w-0 flex-1 rounded-xl border-2 border-slate-200 px-3 py-2 text-sm outline-none focus:border-violet-500" />
            <button onClick={() => setShowKey(!showKey)} className="text-slate-500" aria-label="Show key">
              {showKey ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
          <div className="mt-2 flex gap-2">
            <button onClick={saveKey} disabled={!key} className="btn btn-violet !px-4 !py-2 text-sm">
              Verify & save
            </button>
            {key && (
              <button
                onClick={() => {
                  localStorage.removeItem("yoto_groq_key");
                  setKey("");
                  setModels([]);
                  setKeyMsg("Key removed from this browser.");
                }}
                className="text-xs font-bold text-slate-500"
              >
                Forget key
              </button>
            )}
          </div>
          {keyMsg && <p className="mt-2 text-xs font-semibold text-emerald-700">{keyMsg}</p>}
          <label className="mt-3 block text-xs font-bold text-slate-600">Model</label>
          {models.length ? (
            <select
              value={model}
              onChange={(e) => {
                setModel(e.target.value);
                localStorage.setItem("yoto_groq_model", e.target.value);
              }}
              className="mt-1 w-full rounded-xl border-2 border-slate-200 px-3 py-2 text-sm"
            >
              {models.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.id}
                  {m.context ? ` (${Math.round(m.context / 1000)}k ctx)` : ""}
                </option>
              ))}
            </select>
          ) : (
            <input value={model} onChange={(e) => setModel(e.target.value)} className="mt-1 w-full rounded-xl border-2 border-slate-200 px-3 py-2 text-sm" />
          )}
        </div>

        <div className="card p-5">
          <p className="font-display text-lg font-extrabold text-ink">Context mode</p>
          <div className="mt-3 grid gap-2">
            {(
              [
                ["compare", "Compare side by side", GitCompare, "from-violet-600 to-pink-500"],
                ["graphify", "Graphify (graph-scoped)", Network, "from-emerald-500 to-cyan-500"],
                ["normal", "Normal (full context)", FileText, "from-rose-500 to-orange-400"],
              ] as const
            ).map(([m, l, Icon, g]) => (
              <button key={m} onClick={() => setMode(m)} className={`flex items-center gap-2 rounded-xl px-3 py-2.5 text-left text-sm font-bold ${mode === m ? `bg-gradient-to-r ${g} text-white` : "bg-slate-100 text-slate-700"}`}>
                <Icon size={16} /> {l}
              </button>
            ))}
          </div>
          <div className="mt-4 rounded-2xl bg-ink p-4 text-white">
            <p className="text-xs font-bold uppercase tracking-widest text-yoto">Session prompt tokens</p>
            <p className="mt-1 text-sm">
              Normal: <b>{totals.normal.toLocaleString("en-IN")}</b>
            </p>
            <p className="text-sm">
              Graphify: <b className="text-emerald-300">{totals.graphify.toLocaleString("en-IN")}</b>
            </p>
            {totals.normal > 0 && totals.graphify > 0 && (
              <p className="mt-1 font-display text-xl font-extrabold text-yoto">{(totals.normal / totals.graphify).toFixed(1)}× fewer with Graphify</p>
            )}
          </div>
        </div>
      </aside>

      <section className="card flex min-h-[640px] flex-col overflow-hidden">
        <div className="flex items-center gap-3 bg-gradient-to-r from-violet-600 via-pink-500 to-amber-400 p-4 text-white">
          <Image src="/images/srinivasan-headshot.jpg" alt="Srinivasan" width={48} height={48} className="rounded-full border-2 border-white" />
          <div className="flex-1">
            <p className="font-display text-lg font-extrabold">Yoto · AI Career Mentor</p>
            <p className="text-xs opacity-90">LangGraph agent · Groq · trained on Srinivasan&apos;s programs & career research</p>
          </div>
          {msgs.length > 0 && (
            <button onClick={() => setMsgs([])} aria-label="Clear chat" className="rounded-full bg-white/20 p-2">
              <Trash2 size={16} />
            </button>
          )}
        </div>
        <div className="flex-1 space-y-4 overflow-y-auto p-5">
          {msgs.length === 0 && (
            <div className="py-6 text-center">
              <Zap className="mx-auto text-amber-500" size={36} />
              <p className="mt-2 font-display text-2xl font-extrabold text-ink">Ask anything about AI careers & courses</p>
              <p className="mt-1 text-sm text-slate-500">No key yet? You can still ask. You&apos;ll see the token comparison, and answers appear once a key is added.</p>
              <div className="mx-auto mt-6 grid max-w-2xl gap-2 sm:grid-cols-2">
                {SUGGESTIONS.map((s) => (
                  <button key={s} onClick={() => ask(s)} className="rounded-2xl bg-violet-50 p-3 text-left text-sm font-semibold text-violet-800 hover:bg-violet-100">
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}
          {msgs.map((m, i) =>
            m.role === "user" ? (
              <div key={i} className="ml-auto max-w-[80%] rounded-2xl rounded-br-sm bg-ink px-4 py-3 text-white">
                {m.content}
              </div>
            ) : (
              <div key={i} className={`grid gap-3 ${m.runs.normal && m.runs.graphify ? "xl:grid-cols-2" : ""}`}>
                {m.runs.normal && <RunCard run={m.runs.normal} dryRun={m.dryRun} question={prevQuestion(i)} />}
                {m.runs.graphify && <RunCard run={m.runs.graphify} dryRun={m.dryRun} question={prevQuestion(i)} />}
              </div>
            ),
          )}
          {busy && <p className="animate-pulse text-sm font-bold text-violet-600">Yoto is walking the knowledge graph…</p>}
          <div ref={end} />
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            ask(input);
          }}
          className="flex gap-2 border-t p-4"
        >
          <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="e.g. How do I become an Agentic AI Engineer in 6 months?" className="flex-1 rounded-full border-2 border-slate-200 px-5 py-3 outline-none focus:border-violet-500" />
          <button disabled={busy} className="btn btn-primary" aria-label="Send">
            <Send size={18} />
          </button>
        </form>
      </section>
    </div>
  );
}
