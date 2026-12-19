import { readLeads } from "@/lib/leads";

const GOAL = 3;

// Referral loop: how many people joined using this code. Returns a count only (no personal data).
// With LEAD_WEBHOOK_URL set (Google Apps Script), the count comes from the Leads sheet, which
// also works on Vercel where the local file is not kept. Otherwise it falls back to data/leads.jsonl.
export async function GET(req: Request) {
  const code = new URL(req.url).searchParams.get("code") ?? "";
  if (!/^Y[0-9A-F]{7}$/.test(code)) return Response.json({ count: 0, goal: GOAL, unlocked: false });

  let count = 0;
  const hook = process.env.LEAD_WEBHOOK_URL;
  if (hook) {
    try {
      const url = new URL(hook);
      url.searchParams.set("code", code);
      const r = await fetch(url, { cache: "no-store", signal: AbortSignal.timeout(6000) });
      const d = (await r.json()) as { count?: unknown };
      if (typeof d.count === "number") count = d.count;
    } catch {
      /* sheet unreachable: fall back to local count */
    }
  }
  if (!count) {
    const leads = await readLeads();
    count = new Set(leads.filter((l) => l.ref === code).map((l) => l.email)).size;
  }
  return Response.json({ count, goal: GOAL, unlocked: count >= GOAL });
}
