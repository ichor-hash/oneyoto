import { readEvents, readLeads, saveLead } from "@/lib/leads";
import { storeEnabled } from "@/lib/store";

const clip = (v: unknown, n = 120) => (typeof v === "string" ? v.trim().slice(0, n) : "");

export async function POST(req: Request) {
  const b = (await req.json().catch(() => ({}))) as Record<string, unknown>;
  const email = clip(b.email).toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return Response.json({ error: "Please enter a valid email." }, { status: 400 });
  const name = clip(b.name, 80);
  if (!name) return Response.json({ error: "Please enter your name." }, { status: 400 });
  const ref = clip(b.ref, 12) || null;
  const { lead, stored, forwarded } = await saveLead({
    name,
    email,
    role: clip(b.role, 60),
    interest: clip(b.interest, 120),
    source: clip(b.source, 60) || "website",
    ref: ref && /^Y[0-9A-F]{7}$/.test(ref) ? ref : null,
  });
  return Response.json({ ok: true, code: lead.code, stored, forwarded });
}

// Admin export (used by /admin): GET /api/leads with header `x-admin-token: <ADMIN_TOKEN>`
export async function GET(req: Request) {
  const token = process.env.ADMIN_TOKEN;
  if (!token || req.headers.get("x-admin-token") !== token) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const [leads, events] = await Promise.all([readLeads(), readEvents()]);
  return Response.json({ leads, events, storage: storeEnabled() ? "upstash" : "local-file" }, { headers: { "cache-control": "no-store" } });
}
