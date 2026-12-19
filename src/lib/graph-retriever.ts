// Graphify-style retrieval over the prebuilt graph index.
// Mirrors the `graphify query` -> `graphify section` workflow:
//   1. keyword-match the question against node labels and text (seed nodes)
//   2. expand one hop along graph edges (contains / references)
//   3. return only the Markdown sections of the best nodes, inside a token budget.
// Written with erasable TypeScript only, so `node scripts/benchmark.mjs` can import it directly.

export type GraphNode = { id: string; label: string; file: string; line: number; community: string; text: string };
export type GraphIndex = { meta: Record<string, unknown>; nodes: GraphNode[]; edges: [string, string, string][] };
export type Retrieval = {
  context: string;
  seeds: string[];
  used: { id: string; label: string; file: string; score: number }[];
  candidates: number;
};

const STOP = new Set(
  "a an the and or of to in on for is are be with what which who how do does i me my you your it this that can should from at as by about tell give show want need course program please hours hour hrs".split(" "),
);

const SYNONYMS: Record<string, string[]> = {
  fde: ["forward", "deployed"],
  ml: ["machine", "learning"],
  dl: ["deep", "learning"],
  genai: ["generative", "llm"],
  agent: ["agentic"],
  agents: ["agentic", "agent"],
  job: ["role", "career"],
  jobs: ["role", "career", "roles"],
  salary: ["pay", "lpa"],
  trainer: ["srinivasan", "teaching", "trained"],
  srinivasan: ["trainer", "ramanujam"],
  clients: ["organisations", "trained"],
  companies: ["organisations", "clients"],
  company: ["organisations", "clients"],
  top: ["#1", "demand"],
  best: ["#1", "demand"],
  fees: ["fee", "enrollment"],
  price: ["fees", "enrollment"],
  contact: ["email", "linkedin", "booking"],
  faculty: ["fdp", "trainer", "educators"],
  ops: ["mlops", "llmops"],
  method: ["methodology", "reverse"],
  architect: ["architecture", "solutions"],
};

export function keywords(q: string): string[] {
  const base = q
    .toLowerCase()
    .replace(/[^a-z0-9#+. ]/g, " ")
    .split(/\s+/)
    .map((w) => w.replace(/\.$/, ""))
    .filter((w) => w.length > 1 && !STOP.has(w));
  const out = new Set<string>();
  for (const w of base) {
    out.add(w);
    if (w.endsWith("s") && w.length > 4) out.add(w.slice(0, -1));
    for (const s of SYNONYMS[w] ?? []) out.add(s);
  }
  return [...out];
}

export function retrieve(
  index: GraphIndex,
  question: string,
  opts: { budgetTokens?: number; countTokens?: (s: string) => number; maxSections?: number } = {},
): Retrieval {
  const budget = opts.budgetTokens ?? 1100;
  const count = opts.countTokens ?? ((s: string) => Math.ceil(s.length / 4));
  const maxSections = opts.maxSections ?? 6;
  const kws = keywords(question);

  const score = new Map<string, number>();
  for (const n of index.nodes) {
    const label = n.label.toLowerCase();
    const text = n.text.toLowerCase();
    let s = 0;
    for (const k of kws) {
      if (label.includes(k)) s += 3;
      const hits = text.split(k).length - 1;
      s += Math.min(hits, 3) * 0.5;
    }
    if (s > 0) score.set(n.id, s / Math.sqrt(1 + n.text.length / 900));
  }

  const ranked = [...score.entries()].sort((a, b) => b[1] - a[1]);
  const seeds = ranked.slice(0, 3).map(([id]) => id);

  // one-hop expansion: neighbours inherit a decayed share of the seed's score
  const adj = new Map<string, string[]>();
  for (const [s, t] of index.edges) {
    (adj.get(s) ?? adj.set(s, []).get(s)!).push(t);
    (adj.get(t) ?? adj.set(t, []).get(t)!).push(s);
  }
  for (const seed of seeds) {
    const base = score.get(seed) ?? 0;
    for (const nb of adj.get(seed) ?? []) score.set(nb, (score.get(nb) ?? 0) + base * 0.35);
  }

  const byId = new Map(index.nodes.map((n) => [n.id, n]));
  const final = [...score.entries()].sort((a, b) => b[1] - a[1]);
  const parts: string[] = [];
  const used: Retrieval["used"] = [];
  let tokens = 0;
  for (const [id, s] of final) {
    if (used.length >= maxSections) break;
    const n = byId.get(id)!;
    const chunk = `[${n.file} › ${n.label}]\n${n.text}`;
    const t = count(chunk);
    if (tokens + t > budget) continue;
    parts.push(chunk);
    used.push({ id, label: n.label, file: n.file, score: Math.round(s * 100) / 100 });
    tokens += t;
  }
  return { context: parts.join("\n\n"), seeds: seeds.map((s) => byId.get(s)!.label), used, candidates: score.size };
}
