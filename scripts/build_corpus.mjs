// Builds the knowledge corpus (markdown) that Graphify turns into a graph,
// and the "normal mode" full-context file the baseline assistant stuffs into every prompt.
//
// Usage: node scripts/build_corpus.mjs
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const DATA = path.join(ROOT, "src", "data");
const OUT = path.join(ROOT, "content", "corpus");
const read = (f) => JSON.parse(fs.readFileSync(path.join(DATA, f), "utf8"));

const courses = read("courses.json");
const profile = read("profile.json");
const careers = read("careers.json");

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });

// Concept glossary: cross-links between courses become graph edges.
export const CONCEPTS = [
  ["Agentic AI", /agentic|agent(s)?\b/i, "AI systems that pursue goals by planning, calling tools, observing results and deciding the next step, from single ReAct agents to multi-agent teams."],
  ["LangGraph", /langgraph/i, "Framework for stateful, graph-based agent workflows: StateGraph, nodes, edges, conditional routing, checkpoints, human-in-the-loop interrupts."],
  ["LangChain", /langchain|lcel/i, "Composable building blocks for LLM apps: models, prompts, output parsers, retrievers, runnables (LCEL)."],
  ["RAG", /\brag\b|retriev/i, "Retrieval-Augmented Generation: retrieve relevant evidence at answer time, give it to the model, and generate a grounded, cited answer."],
  ["Knowledge Graphs and Graphify", /graph ?rag|graphify|knowledge.graph|graph-scoped/i, "Graphify turns code and docs into a queryable knowledge graph, so agents retrieve a scoped subgraph instead of reading whole files, which cuts context tokens."],
  ["Token Optimisation", /token|context (budget|window|compression)|cost/i, "Reducing prompt tokens with scoped retrieval, graph context, caching, routing and budgets: lower cost and latency with the same quality."],
  ["CrewAI", /crewai/i, "Role-based multi-agent framework: agents with roles and goals, tasks, crews and flows."],
  ["OpenAI Agents SDK", /agents sdk/i, "First-party agent framework with agents, handoffs, guardrails and tracing."],
  ["MCP", /\bmcp\b|model context protocol/i, "Model Context Protocol: a standard way to expose tools, resources and prompts to AI clients like Claude Code."],
  ["A2A", /\ba2a\b|agent-to-agent/i, "Agent-to-Agent protocol for interoperable agents (agent cards, tasks, messages)."],
  ["Prompt Engineering", /prompt/i, "Zero/few-shot, role prompting, Chain-of-Thought, ReAct, self-reflection, structured output and defensive prompting."],
  ["Embeddings", /embedding/i, "Dense vector representations of meaning used for semantic search, clustering and retrieval."],
  ["Vector Databases", /vector|chromadb|faiss|pgvector/i, "Stores for embeddings with similarity search: ChromaDB, FAISS, pgvector, Azure AI Search."],
  ["Transformers", /transformer|attention|bert|gpt/i, "The attention-based architecture behind modern LLMs: self-attention, multi-head attention, encoder/decoder families."],
  ["Deep Learning", /deep learning|neural|pytorch|cnn|backprop/i, "Neural networks trained with backpropagation, built in PyTorch: MLPs, CNNs, transformers."],
  ["Machine Learning", /machine learning|scikit|regression|random forest|xgboost|classifier|\bml\b/i, "Learning patterns from data: supervised and unsupervised algorithms, evaluation, tuning."],
  ["Evaluation", /eval|ragas|metric|judge/i, "Measuring model and agent quality: metrics, golden datasets, LLM-as-judge, regression suites."],
  ["Guardrails and Security", /guardrail|injection|owasp|security|pii|red-team/i, "Input/output validation, PII redaction, prompt-injection defence, OWASP LLM Top 10."],
  ["Human-in-the-Loop", /human-in-the-loop|hitl|maker.checker|approval/i, "Pausing agents for human review and approval; the maker-checker control for regulated workflows."],
  ["LLMOps and MLOps", /llmops|mlops|mlflow|ci\/cd|monitor|drift|deploy/i, "Versioning, CI/CD, serving, monitoring and cost control for ML and LLM systems in production."],
  ["Azure AI Search", /azure ai search|azure/i, "Enterprise search with indexes, semantic ranker and security trimming, often used for enterprise RAG."],
  ["Fine-tuning", /fine-tun|rlhf|dpo|instruction tuning/i, "Adapting pre-trained models to tasks or styles; compare with RAG and prompting."],
  ["Hallucination", /hallucinat/i, "Confident but unsupported model output; mitigated with grounding, retrieval, evals and system design."],
  ["Workflow Automation (n8n)", /n8n|zapier|automation/i, "Connecting AI to business systems with workflow tools such as n8n and Zapier."],
  ["AI Pair Programming (Claude Code)", /claude code|cursor|copilot|vibe-cod/i, "AI-assisted software development with Claude Code, Cursor and Copilot."],
  ["Client Discovery", /discovery|stakeholder|client|cxo|board/i, "Understanding the real problem, stakeholders and success metrics before building."],
];
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9 -]/g, "").trim().replace(/\s+/g, "-");

function conceptLinks(text) {
  const hits = CONCEPTS.filter(([, re]) => re.test(text)).map(([n]) => `[${n}](concepts.md#${slug(n)})`);
  return hits.length ? `Concepts: ${hits.join(", ")}` : "";
}

const files = {};

// Courses
for (const c of courses) {
  const L = [];
  L.push(`# ${c.title} (${c.hours} hours)`, "", `${c.tagline}`, "", `> ${c.hook}`, "");
  L.push(`## ${c.title} Overview`, "");
  L.push(`- Course code: ${c.code}`, `- Duration: ${c.hours} hours`, `- Format: ${c.format}`, `- Level: ${c.level}`,
    `- Audience: ${c.audience}`, `- Prerequisites: ${c.prerequisites}`, `- Career roles: ${c.roles.join(", ")}`,
    `- Tools: ${c.tools.join(", ")}`, `- Trainer: [Srinivasan Ramanujam](profile.md#srinivasan-ramanujam)`,
    `- Method: [Reverse-Engineering Method](profile.md#teaching-methodology-reverse-engineering)`,
    `- PDF: /pdfs/${c.slug}.pdf`, "");
  L.push(`## ${c.title} Learning Outcomes`, "", ...c.outcomes.map((o) => `- ${o}`), "");
  for (const m of c.modules) {
    L.push(`## ${c.title} Module ${m.no}: ${m.title}`, "");
    L.push(`Duration: ${m.hours} hours.`, `Reverse-engineer first: ${m.startFrom}`, "", "Topics:", ...m.topics.map((t) => `- ${t}`), "",
      `Hands-on lab: ${m.lab}`, `Break it and fix it: ${m.breakIt}`, `Deliverable: ${m.deliverable}`, "",
      conceptLinks([m.title, ...m.topics, m.lab].join(" ")), "");
  }
  L.push(`## ${c.title} Capstone Projects`, "", ...c.capstones.map((x) => `- ${x}`), "");
  L.push(`## ${c.title} Certification`, "", c.certification, "");
  files[`${c.slug}.md`] = L.join("\n");
}

// Concepts
{
  const L = ["# AI Concepts Glossary", ""];
  for (const [n, re, d] of CONCEPTS) {
    const used = courses.filter((c) => c.modules.some((m) => re.test([m.title, ...m.topics, m.lab].join(" "))));
    L.push(`## ${n}`, "", d, "", `Taught in: ${used.map((c) => `[${c.title}](${c.slug}.md)`).join(", ") || "n/a"}`, "");
  }
  files["concepts.md"] = L.join("\n");
}

// Profile
{
  const p = profile;
  const L = [`# ${p.name}`, "", `${p.headline}. ${p.hook}`, "", p.about, ""];
  L.push("## Trainer Achievements and Stats", "", ...p.stats.map((s) => `- ${s.value} ${s.label}`), "");
  L.push("## Organisations and Clients Trained", "", ...p.clients.map((c) => `- ${c}`), "", p.clientNote, "",
    "Campus engagements:", ...p.campus.map((c) => `- ${c}`), "");
  L.push("## Career Journey and Experience", "", ...p.journey.map((j) => `- ${j.years}: ${j.role}, ${j.org}. ${j.note}`), "");
  L.push("## Teaching Methodology: Reverse Engineering", "",
    "Every session follows Build → Break Down → Rebuild → Break It → Explain (the Yoto Loop: Learn · Build · Break · Fix · Explain).", "",
    ...p.methodology.map((m) => `- ${m.step}: ${m.text}`), "", `The Yoto Test: ${p.yotoTest}`, "");
  L.push("## Areas of Expertise", "", p.expertise.join(", "), "");
  L.push("## Consulting Services by One Yoto", "", ...p.consulting.map((c) => `- ${c.title}: ${c.text}`), "");
  L.push("## Published Books", "", ...p.books.map((b) => `- ${b}`), "");
  L.push("## Contact and Booking", "", `- WhatsApp: ${p.whatsappDisplay} (https://wa.me/${p.whatsapp}) for batch dates, fees, corporate and college enquiries`, `- Email: ${p.email}`, `- LinkedIn: ${p.linkedin}`, `- Website: ${p.website}`,
    `- Based in ${p.location}. Delivers in ${p.languages.join(" and ")}, on-site across India and online worldwide.`,
    "- Free 30-minute AI Career Clarity Call for individuals; free 60-minute Agentic AI Readiness Diagnostic for companies.", "");
  files["profile.md"] = L.join("\n");
}

// Careers
{
  const byslug = Object.fromEntries(courses.map((c) => [c.slug, c]));
  const L = ["# Top AI Jobs in India 2026-2027", "", "Which AI job position is at the top, and how to get there.", ""];
  L.push("## AI Job Market Signals", "", ...careers.signals.map((s) => `- ${s.value}: ${s.label}`), "",
    "Salary figures are indicative ranges from 2026 Indian job-market reports.", "");
  for (const r of careers.roles) {
    L.push(`## AI Role #${r.rank}: ${r.title}`, "", `${r.badge}. Pay: ${r.pay}.`, r.why, "", `Key skills: ${r.skills.join(", ")}`,
      `Recommended course path: ${r.courses.map((s) => `[${byslug[s].title} (${byslug[s].hours}h)](${s}.md)`).join(" then ")}`, "");
  }
  files["careers.md"] = L.join("\n");
}

// Cloned www.oneyoto.in content
{
  const raw = fs.readFileSync(path.join(ROOT, "content", "source", "oneyoto-in-extracted.txt"), "utf8");
  const names = { About: "About One Yoto", DigitalMarketing: "Digital Growth Services", Footer: "Site Footer", Founder: "Founder Page",
    Home: "Home Page", InternshipProgram: "Internship Program", ProductDevelopment: "AI SaaS Product Engineering",
    ServicesPage: "Services", TrainingProgram: "Training and Upskilling", founder: "" };
  const L = ["# One Yoto Website (www.oneyoto.in)", ""];
  for (const block of raw.split("===== ").filter(Boolean)) {
    const [head, ...lines] = block.split("\n");
    const key = head.split("-")[0];
    if (!names[key] || !lines.join("").trim()) continue;
    L.push(`## One Yoto ${names[key]}`, "", ...lines.filter((l) => l.trim().length > 2).map((l) => `- ${l.trim()}`), "");
  }
  files["oneyoto-site.md"] = L.join("\n");
}

// FAQ
files["faq.md"] = `# Frequently Asked Questions

## FAQ: Delivery Modes
Programs run as corporate batches (on-site or virtual), campus FDPs and student bootcamps, open weekend cohorts and 1:1 mentoring. Language: English, with Tamil support where useful.

## FAQ: Fees and Enrollment
Fees depend on format, batch size and customisation. WhatsApp ${profile.whatsappDisplay} or email ${profile.email} for batch dates and a proposal. Individuals can start with the free AI Career Clarity Call.

## FAQ: Certificates
Every program ends with a defended capstone and a One Yoto certificate. Certification needs a working capstone, not just attendance.

## FAQ: Which Course Should I Take First
Students and freshers: AI · ML · DL Mastery (40h), then the Agentic AI Developer Program (60h). Developers: Agentic AI Developer (60h), then Forward Deployed Engineer (30h). Leaders: AI Product Manager & AI Leadership (20h). Faculty: AI Train-the-Trainer FDP (30h). Take the AI Career Compass quiz on the site for a personalised path.

## FAQ: Why Reverse Engineering Works
Learners meet a working system first, so theory has something to attach to. Deliberate breaking corrects misconceptions on screen, and this is the method used with 95,000+ professionals and students.

## FAQ: Corporate Customisation
Corporate programs swap in your stack (Azure, AWS, GCP, open models), your data in the labs and your compliance controls (maker–checker HITL, RBAC, audit).
`;

for (const [f, body] of Object.entries(files)) fs.writeFileSync(path.join(OUT, f), body);
const full = Object.entries(files).map(([f, b]) => `<!-- file: ${f} -->\n${b}`).join("\n\n");
fs.writeFileSync(path.join(ROOT, "src", "data", "full-context.md"), full);
fs.writeFileSync(path.join(ROOT, "src", "data", "full-context.json"), JSON.stringify({ text: full }));
console.log(`corpus: ${Object.keys(files).length} files, ${full.length} chars → content/corpus/ and src/data/full-context.md`);
