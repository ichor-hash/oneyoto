// Converts Graphify's graph.json into a compact runtime index for the AI assistant.
// Each heading node gets the text of its Markdown section (the same text `graphify section` prints),
// and links to heading anchors (e.g. concepts.md#rag) become extra "references" edges.
//
// Usage: node scripts/build_graph_index.mjs
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const CORPUS = path.join(ROOT, "content", "corpus");
const graph = JSON.parse(fs.readFileSync(path.join(CORPUS, "graphify-out", "graph.json"), "utf8"));

const fileLines = {};
const lines = (f) => (fileLines[f] ??= fs.readFileSync(path.join(CORPUS, f), "utf8").split("\n"));
const level = (l) => (l.match(/^(#{1,6})\s/) || [, ""])[1].length;
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9 -]/g, "").trim().replace(/\s+/g, "-");

const nodes = [];
const byFileSlug = {};
for (const n of graph.nodes) {
  if (n.node_kind !== "heading") continue;
  const L = lines(n.source_file);
  const start = parseInt(String(n.source_location).replace("L", ""), 10) - 1;
  const lv = level(L[start]) || 1;
  let end = start + 1;
  // h1 sections stop at the first sub-heading; others stop at the next heading of same/higher level
  while (end < L.length && !(level(L[end]) && (lv === 1 || level(L[end]) <= lv))) end++;
  const text = L.slice(start, end).join("\n").trim();
  nodes.push({ id: n.id, label: n.label, file: n.source_file, line: start + 1, community: n.community_name ?? String(n.community), text });
  byFileSlug[`${n.source_file}#${slug(n.label)}`] = n.id;
}

const ids = new Set(nodes.map((n) => n.id));
const edges = [];
for (const l of graph.links) {
  if (ids.has(l.source) && ids.has(l.target)) edges.push([l.source, l.target, l.relation]);
}
// Anchor-resolved references: heading -> heading
let anchorEdges = 0;
for (const n of nodes) {
  for (const m of n.text.matchAll(/\]\(([\w.-]+\.md)#([\w-]+)\)/g)) {
    const t = byFileSlug[`${m[1]}#${m[2]}`];
    if (t && t !== n.id) { edges.push([n.id, t, "references"]); anchorEdges++; }
  }
  for (const m of n.text.matchAll(/\]\(([\w.-]+\.md)\)/g)) {
    const t = nodes.find((x) => x.file === m[1] && x.line === 1);
    if (t && t.id !== n.id) { edges.push([n.id, t.id, "references"]); anchorEdges++; }
  }
}

const out = {
  meta: {
    source: "Graphify (graphifyy) · `graphify update content/corpus` · AST/markdown extraction, 0 LLM tokens",
    graphNodes: graph.nodes.length,
    graphEdges: graph.links.length,
    sectionNodes: nodes.length,
    indexEdges: edges.length,
    anchorEdges,
    communities: new Set(graph.nodes.map((n) => n.community)).size,
    builtAt: new Date().toISOString(),
  },
  nodes,
  edges,
};
fs.writeFileSync(path.join(ROOT, "src", "data", "graph-index.json"), JSON.stringify(out));
console.log("graph index:", out.meta);
