// Lists the chat models available to the visitor's own Groq key (BYOK).
export async function POST(req: Request) {
  const key = req.headers.get("x-groq-key")?.trim();
  if (!key) return Response.json({ error: "Missing Groq API key" }, { status: 400 });
  const res = await fetch("https://api.groq.com/openai/v1/models", { headers: { Authorization: `Bearer ${key}` } });
  if (!res.ok) {
    return Response.json({ error: res.status === 401 ? "Groq says this key is invalid." : `Groq error ${res.status}` }, { status: res.status });
  }
  const data = (await res.json()) as { data: { id: string; active?: boolean; context_window?: number }[] };
  const models = data.data
    .filter((m) => m.active !== false && !/whisper|tts|guard|playai|orpheus|distil/i.test(m.id))
    .map((m) => ({ id: m.id, context: m.context_window ?? null }))
    .sort((a, b) => a.id.localeCompare(b.id));
  return Response.json({ models });
}
