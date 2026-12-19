import fs from "node:fs/promises";
import path from "node:path";
import { storeEnabled, storeEvent } from "@/lib/store";

// Funnel events (e.g. WhatsApp enquiry clicks). No personal data: event, topic, source, page.
export async function POST(req: Request) {
  const b = (await req.json().catch(() => ({}))) as Record<string, unknown>;
  const clip = (v: unknown) => (typeof v === "string" ? v.slice(0, 80) : "");
  const evt = { type: clip(b.event) || "event", topic: clip(b.topic), source: clip(b.source), page: clip(b.page), at: new Date().toISOString() };
  if (storeEnabled()) {
    await storeEvent(JSON.stringify(evt)).catch((e) => console.error("event store failed", e));
  } else try {
    await fs.mkdir(path.join(process.cwd(), "data"), { recursive: true });
    await fs.appendFile(path.join(process.cwd(), "data", "events.jsonl"), JSON.stringify(evt) + "\n");
  } catch {
    /* read-only disk on serverless */
  }
  const hook = process.env.LEAD_WEBHOOK_URL;
  if (hook) {
    await fetch(hook, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(evt), signal: AbortSignal.timeout(5000) }).catch(() => {});
  }
  return new Response(null, { status: 204 });
}
