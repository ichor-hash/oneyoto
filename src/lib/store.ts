import "server-only";

// Upstash Redis over its REST API (no SDK needed). Works on Vercel, where the disk is read-only.
// Env names: the Vercel Upstash integration sets KV_REST_API_URL / KV_REST_API_TOKEN;
// an Upstash console database gives UPSTASH_REDIS_REST_URL / UPSTASH_REDIS_REST_TOKEN. Either works.
//
// Keys (prefix "oyweb:" because the same database also serves the One Yoto growth-os app,
// which uses "oy:*" keys, e.g. a hash at oy:leads):
//   oyweb:leads        list of lead JSON, newest first
//   oyweb:emails       set of lead emails (unique-lead count)
//   oyweb:ref:<CODE>   set of emails that joined with referral code CODE
//   oyweb:events       list of funnel-event JSON (WhatsApp clicks), newest first, capped

const URL_ = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL || "";
const TOKEN = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN || "";
const MAX_EVENTS = 10000;
const K = { leads: "oyweb:leads", emails: "oyweb:emails", events: "oyweb:events", ref: (c: string) => `oyweb:ref:${c}` };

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
    ["LPUSH", K.leads, json],
    ["SADD", K.emails, lead.email],
  ];
  if (lead.ref) cmds.push(["SADD", K.ref(lead.ref), lead.email]);
  await pipeline(cmds);
}

export async function storeEvent(json: string) {
  await pipeline([
    ["LPUSH", K.events, json],
    ["LTRIM", K.events, 0, MAX_EVENTS - 1],
  ]);
}

export async function storeReferralCount(code: string): Promise<number> {
  const [n] = await pipeline([["SCARD", K.ref(code)]]);
  return Number(n) || 0;
}

export async function storeList(which: "leads" | "events", limit = 5000): Promise<string[]> {
  const [rows] = await pipeline([["LRANGE", K[which], 0, limit - 1]]);
  return Array.isArray(rows) ? (rows as string[]) : [];
}
