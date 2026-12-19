import { runAgent, type Mode, type Turn } from "@/lib/agent";

// BYOK: the visitor's Groq key arrives in the `x-groq-key` header, is used for this one request
// and is never logged or stored on the server.
export async function POST(req: Request) {
  const apiKey = req.headers.get("x-groq-key")?.trim() || undefined;
  const body = (await req.json().catch(() => ({}))) as {
    question?: string;
    mode?: Mode | "compare";
    model?: string;
    history?: Turn[];
    dryRun?: boolean;
  };
  const question = (body.question ?? "").toString().slice(0, 1200).trim();
  if (!question) return Response.json({ error: "Ask a question first." }, { status: 400 });
  const history = Array.isArray(body.history) ? body.history.slice(-6) : [];
  const dryRun = Boolean(body.dryRun) || !apiKey;
  const mode = body.mode ?? "graphify";
  const common = { question, history, apiKey, model: body.model, dryRun };

  if (mode === "compare") {
    const [normal, graphify] = await Promise.all([
      runAgent({ ...common, mode: "normal" }),
      runAgent({ ...common, mode: "graphify" }),
    ]);
    return Response.json({ dryRun, runs: { normal, graphify } });
  }
  const run = await runAgent({ ...common, mode: mode === "normal" ? "normal" : "graphify" });
  return Response.json({ dryRun, runs: { [run.mode]: run } });
}
