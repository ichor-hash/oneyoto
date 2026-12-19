import { readLeads } from "@/lib/leads";

// Referral loop: how many people joined using this code. Returns a count only (no personal data).
export async function GET(req: Request) {
  const code = new URL(req.url).searchParams.get("code") ?? "";
  if (!/^Y[0-9A-F]{7}$/.test(code)) return Response.json({ count: 0 });
  const leads = await readLeads();
  const count = new Set(leads.filter((l) => l.ref === code).map((l) => l.email)).size;
  return Response.json({ count, goal: 3, unlocked: count >= 3 });
}
