import "server-only";

// Upstash Redis over its REST API (no SDK needed). Works on Vercel, where the disk is read-only.
// Env names: the Vercel Upstash integration sets KV_REST_API_URL / KV_REST_API_TOKEN;
// an Upstash console database gives UPSTASH_REDIS_REST_URL / UPSTASH_REDIS_REST_TOKEN. Either works.
//
// Keys:
//   oy:leads        list of lead JSON, newest first
//   oy:emails       set of lead emails (unique-lead count)
//   oy:ref:<CODE>   set of emails that joined with referral code CODE
//   oy:events       list of funnel-event JSON (WhatsApp clicks), newest first, capped

const URL_ = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL || "";
const TOKEN = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN || "";
const MAX_EVENTS = 20000;

export const storeEnabled = () => Boolean(URL_ && TOKEN);

type Cmd = (string | number)[];

async function pipeline(cmds: Cmd[]): Promise<unknown[]> {
  const r = await fetch(`${URL_.replace(/\/$/, "")}/pipeline`, {
    method: "POST",
    headers: { Authorization: `Bearer ${TOKEN}`, "content-type": "application/json" },
    body: JSON.stringify(cmds),
    cache: "no-store",
    signal: AbortSignal.timeout(6000),
  });
  if (!r.ok) throw new Error(`Upstash ${r.status}`);
  const out = (await r.json()) as { result?: unknown; error?: string }[];
  const err = out.find((o) => o.error);
  if (err) throw new Error(`Upstash: ${err.error}`);
  return out.map((o) => o.result);
}

export async function storeLead(lead: { email: string; ref: string | null }, json: string) {
  const cmds: Cmd[] = [
    ["LPUSH", "oy:leads", json],
    ["SADD", "oy:emails", lead.email],
  ];
  if (lead.ref) cmds.push(["SADD", `oy:ref:${lead.ref}`, lead.email]);
  await pipeline(cmds);
}

export async function storeEvent(json: string) {
  await pipeline([
    ["LPUSH", "oy:events", json],
    ["LTRIM", "oy:events", 0, MAX_EVENTS - 1],
  ]);
}

export async function storeReferralCount(code: string): Promise<number> {
  const [n] = await pipeline([["SCARD", `oy:ref:${code}`]]);
  return Number(n) || 0;
}

export async function storeList(key: "oy:leads" | "oy:events", limit = 5000): Promise<string[]> {
  const [rows] = await pipeline([["LRANGE", key, 0, limit - 1]]);
  return Array.isArray(rows) ? (rows as string[]) : [];
}
