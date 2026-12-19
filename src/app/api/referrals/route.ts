import { readLeads } from "@/lib/leads";
import { storeEnabled, storeReferralCount } from "@/lib/store";

const GOAL = 3;

// Referral loop: how many people joined using this code. Returns a count only (no personal data).
// Source, in order: Upstash Redis, then the Google Sheet webhook (LEAD_WEBHOOK_URL ?code=),
// then the local leads file (dev).
export async function GET(req: Request) {
  const code = new URL(req.url).searchParams.get("code") ?? "";
  if (!/^Y[0-9A-F]{7}$/.test(code)) return Response.json({ count: 0, goal: GOAL, unlocked: false });

  let count = 0;
  if (storeEnabled()) {
    count = await storeReferralCount(code).catch(() => 0);
  } else if (process.env.LEAD_WEBHOOK_URL) {
    try {
      const url = new URL(process.env.LEAD_WEBHOOK_URL);
      url.searchParams.set("code", code);
      const r = await fetch(url, { cache: "no-store", signal: AbortSignal.timeout(6000) });
      const d = (await r.json()) as { count?: unknown };
      if (typeof d.count === "number") count = d.count;
    } catch {
      /* sheet unreachable */
    }
  }
  if (!count && !storeEnabled()) {
    const leads = await readLeads();
    count = new Set(leads.filter((l) => l.ref === code).map((l) => l.email)).size;
  }
  return Response.json({ count, goal: GOAL, unlocked: count >= GOAL });
}
