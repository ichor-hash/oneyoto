// Token benchmark: Normal (full-context) vs Graphify (graph-scoped context).
// Part A: runtime AI assistant over the website knowledge base (13 docs).
// Part B: developer side, i.e. an AI coding agent reading this Next.js codebase vs querying its Graphify graph.
//
// Usage: node scripts/benchmark.mjs     (requires `graphify` CLI on PATH; see README)
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { getEncoding } from "js-tiktoken";
import { retrieve } from "../src/lib/graph-retriever.ts";

const ROOT = path.resolve(import.meta.dirname, "..");
const enc = getEncoding("cl100k_base");
const tok = (s) => enc.encode(s).length;
const PERSONA_TOKENS = 170; // approx size of the assistant's persona/rules block
const PRICE_IN = 0.59; // USD per 1M input tokens, illustrative (Groq Llama-3.3-70B list price; check current pricing)
const USD_INR = 85;

const full = JSON.parse(fs.readFileSync(path.join(ROOT, "src/data/full-context.json"), "utf8")).text;
const index = JSON.parse(fs.readFileSync(path.join(ROOT, "src/data/graph-index.json"), "utf8"));
const corpusDir = path.join(ROOT, "content/corpus");
const graphPath = path.join(corpusDir, "graphify-out/graph.json");

const gfy = (args, cwd = corpusDir) => {
  try {
    return execFileSync("graphify", args, { cwd, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
  } catch (e) {
    return String(e.stdout || "");
  }
};

const QUESTIONS = [
  { q: "What is covered in the 40 hour AI ML DL course?", must: ["Classical Machine Learning", "PyTorch"] },
  { q: "Give me the module list of the Agentic AI Developer 60 hour program", must: ["LangGraph", "MCP"] },
  { q: "What does the Forward Deployed Engineer course teach about client discovery?", must: ["Stakeholder", "discovery"] },
  { q: "Which AI job is at the top in India right now?", must: ["Agentic AI Engineer", "300%"] },
  { q: "Who is Srinivasan Ramanujam and which companies has he trained?", must: ["Hexaware", "40,000"] },
  { q: "How do I contact the trainer?", must: ["srinivasan@oneyoto.in"] },
  { q: "What is the reverse engineering teaching method?", must: ["Break Down", "Rebuild"] },
  { q: "Which course should a fresher take first?", must: ["AI · ML · DL Mastery"] },
  { q: "Do you offer faculty development programs for colleges?", must: ["FDP", "educators"] },
  { q: "What consulting services does One Yoto provide?", must: ["Readiness Diagnostic"] },
  { q: "What capstone projects are in the FDE course?", must: ["Capstone"] },
  { q: "How does RAG appear across the courses?", must: ["Retrieval"] },
];

console.log("Part A — runtime assistant");
const fullTokens = tok(full);
const rows = [];
for (const { q, must } of QUESTIONS) {
  const normalPrompt = PERSONA_TOKENS + fullTokens + tok(q);
  const r = retrieve(index, q, { budgetTokens: 1100, countTokens: tok });
  const graphPrompt = PERSONA_TOKENS + tok(r.context) + tok(q);
  // Real Graphify CLI path: query (budgeted) + section text for the top start nodes
  const qOut = gfy(["query", q, "--budget", "500", "--graph", graphPath]);
  const starts = (qOut.match(/Start: \[(.*?)\] \|/) || [, ""])[1].split("', '").map((s) => s.replace(/^'|'$/g, "")).filter(Boolean);
  const secs = starts.slice(0, 3).map((s) => gfy(["section", s, "--graph", graphPath, "--max-chars", "2500"])).join("\n");
  const cliTokens = tok(qOut) + tok(secs);
  const covered = (ctx) => must.filter((m) => ctx.toLowerCase().includes(m.toLowerCase())).length / must.length;
  rows.push({
    question: q,
    normalTokens: normalPrompt,
    graphifyTokens: graphPrompt,
    graphifyCliTokens: cliTokens,
    savedPct: Math.round((1 - graphPrompt / normalPrompt) * 1000) / 10,
    factCoverageNormal: covered(full),
    factCoverageGraphify: covered(r.context),
    sections: r.used.map((u) => u.label),
  });
  console.log(`  ${normalPrompt.toString().padStart(6)} → ${graphPrompt.toString().padStart(5)}  (${rows.at(-1).savedPct}%)  ${q}`);
}
const sum = (k) => rows.reduce((a, r) => a + r[k], 0);
const avg = (k) => sum(k) / rows.length;
const monthly = (tokensPerChat) => {
  const usd = (tokensPerChat * 10000 * PRICE_IN) / 1e6;
  return { usd: Math.round(usd * 100) / 100, inr: Math.round(usd * USD_INR) };
};

// Part B — developer side
console.log("Part B — codebase context for an AI coding agent");
const codeDir = path.join(ROOT, "content/codegraph");
fs.rmSync(codeDir, { recursive: true, force: true });
const srcFiles = [];
const walk = (d) => {
  for (const f of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, f.name);
    if (f.isDirectory()) walk(p);
    else if (/\.(ts|tsx|mjs|css)$/.test(f.name)) srcFiles.push(p);
  }
};
walk(path.join(ROOT, "src"));
walk(path.join(ROOT, "scripts"));
let codeTokens = 0;
for (const f of srcFiles) {
  const rel = path.relative(ROOT, f);
  const dest = path.join(codeDir, rel);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.copyFileSync(f, dest);
  codeTokens += tok(fs.readFileSync(f, "utf8"));
}
gfy(["update", "."], codeDir);
const codeGraph = JSON.parse(fs.readFileSync(path.join(codeDir, "graphify-out/graph.json"), "utf8"));
const report = fs.readFileSync(path.join(codeDir, "graphify-out/GRAPH_REPORT.md"), "utf8");
const DEV_QS = [
  "how does the chat route call the langgraph agent",
  "where are tokens counted",
  "how are leads and referral codes saved",
  "how is the graph retriever scoring nodes",
];
const devRows = DEV_QS.map((q) => {
  const out = gfy(["query", q, "--budget", "800", "--graph", path.join(codeDir, "graphify-out/graph.json")], codeDir);
  return { question: q, normalTokens: codeTokens, graphifyTokens: tok(out) };
});
for (const d of devRows) console.log(`  ${d.normalTokens} → ${d.graphifyTokens}  ${d.question}`);

const result = {
  generatedAt: new Date().toISOString(),
  tokenizer: "cl100k_base (js-tiktoken); Groq reports exact per-model counts live in the assistant",
  pricing: { usdPerMillionInput: PRICE_IN, usdInr: USD_INR, note: "Illustrative list price for Llama-3.3-70B on Groq; verify current pricing." },
  graph: index.meta,
  assistant: {
    corpusFiles: 13,
    fullContextTokens: fullTokens,
    questions: rows,
    avgNormal: Math.round(avg("normalTokens")),
    avgGraphify: Math.round(avg("graphifyTokens")),
    avgGraphifyCli: Math.round(avg("graphifyCliTokens")),
    reductionX: Math.round((avg("normalTokens") / avg("graphifyTokens")) * 10) / 10,
    savedPct: Math.round((1 - avg("graphifyTokens") / avg("normalTokens")) * 1000) / 10,
    factCoverageNormal: Math.round(avg("factCoverageNormal") * 100),
    factCoverageGraphify: Math.round(avg("factCoverageGraphify") * 100),
    monthly10k: { normal: monthly(avg("normalTokens")), graphify: monthly(avg("graphifyTokens")) },
  },
  codebase: {
    files: srcFiles.length,
    graphNodes: codeGraph.nodes.length,
    graphEdges: codeGraph.links.length,
    fullReadTokens: codeTokens,
    graphReportTokens: tok(report),
    questions: devRows,
    avgGraphify: Math.round(devRows.reduce((a, r) => a + r.graphifyTokens, 0) / devRows.length),
  },
};
fs.writeFileSync(path.join(ROOT, "src/data/benchmark.json"), JSON.stringify(result, null, 2));
console.log(`\nAssistant: avg ${result.assistant.avgNormal} → ${result.assistant.avgGraphify} tokens (${result.assistant.reductionX}× fewer, ${result.assistant.savedPct}% saved); fact coverage ${result.assistant.factCoverageNormal}% vs ${result.assistant.factCoverageGraphify}%`);
console.log(`Codebase: full read ${codeTokens} tokens vs avg graph query ${result.codebase.avgGraphify} tokens`);
