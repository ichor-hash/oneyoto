import "server-only";
import { Annotation, END, START, StateGraph } from "@langchain/langgraph";
import { ChatGroq } from "@langchain/groq";
import { AIMessage, HumanMessage, SystemMessage } from "@langchain/core/messages";
import fullContextJson from "@/data/full-context.json";
import graphIndex from "@/data/graph-index.json";
import { retrieve, type GraphIndex } from "@/lib/graph-retriever";
import { countTokens } from "@/lib/tokens";

const fullContext = fullContextJson.text;

export type Mode = "normal" | "graphify";
export type Turn = { role: "user" | "assistant"; content: string };
export type Cta = { label: string; href: string };

const PERSONA = `You are "Yoto", the AI career mentor on the website of Srinivasan Ramanujam, founder of One Yoto (An Agentic AI Product Development Company), India's hands-on Agentic AI trainer and consultant.
Rules:
- Answer ONLY from the CONTEXT. If it is not there, say so briefly and suggest WhatsApp +91 73388 30170 or emailing srinivasan@oneyoto.in.
- For fees, batch dates or bookings, point to WhatsApp +91 73388 30170.
- Be warm, specific and concise (under 180 words). Use short bullets for lists.
- When relevant, mention the reverse-engineering method (Build → Break Down → Rebuild → Break It → Explain).
- Never invent fees, dates or client names.`;

const State = Annotation.Root({
  question: Annotation<string>(),
  mode: Annotation<Mode>(),
  history: Annotation<Turn[]>({ reducer: (_a, b) => b, default: () => [] }),
  intent: Annotation<string>(),
  context: Annotation<string>(),
  retrieval: Annotation<{ seeds: string[]; used: { label: string; file: string; score: number }[] } | null>({
    reducer: (_a, b) => b,
    default: () => null,
  }),
  answer: Annotation<string>(),
  usage: Annotation<{ input: number; output: number; total: number } | null>({ reducer: (_a, b) => b, default: () => null }),
  cta: Annotation<Cta>(),
  trace: Annotation<string[]>({ reducer: (a, b) => a.concat(b), default: () => [] }),
});
type S = typeof State.State;

type RunConfig = { configurable?: { apiKey?: string; model?: string; dryRun?: boolean } };

// ── nodes ───────────────────────────────────────────────────────────────────
function classify(s: S) {
  const q = s.question.toLowerCase();
  const intent = /salary|job|role|career|switch|placement|hire|top/.test(q)
    ? "career"
    : /consult|company|team|corporate|project|build for|diagnostic|cost/.test(q)
      ? "consulting"
      : /who is|srinivasan|trainer|experience|client|trained|contact|email/.test(q)
        ? "trainer"
        : /token|graphify|optimi/.test(q)
          ? "token"
          : "course";
  return { intent, trace: [`classify → intent=${intent}`] };
}

function retrieveFull() {
  return { context: fullContext, retrieval: null, trace: [`retrieve_full → whole knowledge base (${countTokens(fullContext)} tokens)`] };
}

function retrieveGraph(s: S) {
  const r = retrieve(graphIndex as unknown as GraphIndex, s.question, { budgetTokens: 1100, countTokens });
  return {
    context: r.context,
    retrieval: { seeds: r.seeds, used: r.used },
    trace: [`retrieve_graph → ${r.candidates} candidate nodes, ${r.used.length} sections, ${countTokens(r.context)} tokens`],
  };
}

async function generate(s: S, config: RunConfig) {
  const { apiKey, model, dryRun } = config.configurable ?? {};
  if (dryRun || !apiKey) return { answer: "", usage: null, trace: ["generate → skipped (dry run: token estimate only)"] };
  const llm = new ChatGroq({ apiKey, model: model || "llama-3.3-70b-versatile", temperature: 0.3, maxTokens: 450 });
  const msgs = [
    new SystemMessage(`${PERSONA}\n\nCONTEXT:\n${s.context}`),
    ...s.history.slice(-4).map((t) => (t.role === "user" ? new HumanMessage(t.content) : new AIMessage(t.content))),
    new HumanMessage(s.question),
  ];
  const res = await llm.invoke(msgs);
  const u = res.usage_metadata;
  return {
    answer: typeof res.content === "string" ? res.content : JSON.stringify(res.content),
    usage: u ? { input: u.input_tokens, output: u.output_tokens, total: u.total_tokens } : null,
    trace: [`generate → ${model} (${u?.input_tokens ?? "?"} in / ${u?.output_tokens ?? "?"} out)`],
  };
}

const CTAS: Record<string, Cta> = {
  career: { label: "Take the 2-minute AI Career Compass", href: "/careers#compass" },
  consulting: { label: "Book a free Agentic AI Readiness Diagnostic", href: "/consulting#book" },
  trainer: { label: "Connect with Srinivasan on LinkedIn", href: "https://www.linkedin.com/in/writersrinivasan" },
  token: { label: "See the full Graphify token benchmark", href: "/token-lab" },
  course: { label: "Download the free course TOC (PDF)", href: "/courses" },
};
function nudge(s: S) {
  return { cta: CTAS[s.intent] ?? CTAS.course, trace: [`funnel_nudge → ${s.intent}`] };
}

// ── graph ───────────────────────────────────────────────────────────────────
export const agent = new StateGraph(State)
  .addNode("classify", classify)
  .addNode("retrieve_full", retrieveFull)
  .addNode("retrieve_graph", retrieveGraph)
  .addNode("generate", generate)
  .addNode("funnel_nudge", nudge)
  .addEdge(START, "classify")
  .addConditionalEdges("classify", (s: S) => (s.mode === "graphify" ? "retrieve_graph" : "retrieve_full"), [
    "retrieve_graph",
    "retrieve_full",
  ])
  .addEdge("retrieve_full", "generate")
  .addEdge("retrieve_graph", "generate")
  .addEdge("generate", "funnel_nudge")
  .addEdge("funnel_nudge", END)
  .compile();

export async function runAgent(opts: {
  question: string;
  mode: Mode;
  history: Turn[];
  apiKey?: string;
  model?: string;
  dryRun?: boolean;
}) {
  const t0 = Date.now();
  const base = { mode: opts.mode, contextTokens: 0, promptTokensEstimate: 0, latencyMs: 0 };
  try {
    const out = await agent.invoke(
      { question: opts.question, mode: opts.mode, history: opts.history },
      { configurable: { apiKey: opts.apiKey, model: opts.model, dryRun: opts.dryRun } },
    );
    const contextTokens = countTokens(out.context);
    const historyText = opts.history.slice(-4).map((t) => t.content).join("\n");
    return {
      ...base,
      answer: out.answer,
      cta: out.cta,
      usage: out.usage,
      retrieval: out.retrieval,
      trace: out.trace,
      contextTokens,
      promptTokensEstimate: countTokens(PERSONA) + contextTokens + countTokens(historyText) + countTokens(opts.question) + 12,
      latencyMs: Date.now() - t0,
      error: null as string | null,
    };
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    const ctx = opts.mode === "normal" ? countTokens(fullContext) : 0;
    const tooBig = /413|too large|rate limit|429|tokens per minute|TPM|context_length/i.test(msg);
    return {
      ...base,
      answer: "",
      cta: CTAS.token,
      usage: null,
      retrieval: null,
      trace: ["error"],
      contextTokens: ctx,
      promptTokensEstimate: ctx,
      latencyMs: Date.now() - t0,
      error: /401|invalid_api_key/i.test(msg)
        ? "Groq rejected this API key (401). Check the key at console.groq.com/keys and save it again."
        : tooBig
        ? `Groq rejected this request: the prompt is too large for your model or tier (${msg.slice(0, 160)}). That's exactly the problem Graphify fixes. Try Graphify mode.`
        : msg.slice(0, 300),
    };
  }
}
