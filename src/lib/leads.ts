import "server-only";
import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import { storeEnabled, storeLead, storeList } from "./store";

export type Lead = {
  name: string;
  email: string;
  role: string;
  interest: string;
  source: string;
  ref: string | null;
  code: string;
  at: string;
};

// Storage, in order: Upstash Redis when configured (see store.ts; this is what Vercel uses),
// otherwise a local JSON-lines file (dev). LEAD_WEBHOOK_URL, if set, also gets every lead.
const FILE = path.join(process.cwd(), "data", "leads.jsonl");

export const referralCode = (email: string) =>
  "Y" + crypto.createHash("sha256").update(email.toLowerCase().trim()).digest("hex").slice(0, 7).toUpperCase();

export async function readLeads(): Promise<Lead[]> {
  if (storeEnabled()) {
    try {
      return (await storeList("oy:leads")).map((l) => JSON.parse(l) as Lead);
    } catch {
      return [];
    }
  }
  try {
    const raw = await fs.readFile(FILE, "utf8");
    return raw.split("\n").filter(Boolean).map((l) => JSON.parse(l) as Lead).reverse();
  } catch {
    return [];
  }
}

export type FunnelEvent = { type: string; topic: string; source: string; page: string; at: string };

export async function readEvents(): Promise<FunnelEvent[]> {
  try {
    if (storeEnabled()) return (await storeList("oy:events")).map((l) => JSON.parse(l) as FunnelEvent);
    const raw = await fs.readFile(path.join(process.cwd(), "data", "events.jsonl"), "utf8");
    return raw.split("\n").filter(Boolean).map((l) => JSON.parse(l) as FunnelEvent).reverse();
  } catch {
    return [];
  }
}

export async function saveLead(input: Omit<Lead, "code" | "at">): Promise<{ lead: Lead; stored: boolean; forwarded: boolean }> {
  const lead: Lead = { ...input, code: referralCode(input.email), at: new Date().toISOString() };
  let stored = false;
  let forwarded = false;
  if (storeEnabled()) {
    try {
      await storeLead(lead, JSON.stringify(lead));
      stored = true;
    } catch (e) {
      console.error("lead store failed", e);
    }
  }
  if (!stored) try {
    await fs.mkdir(path.dirname(FILE), { recursive: true });
    await fs.appendFile(FILE, JSON.stringify(lead) + "\n");
    stored = true;
  } catch {
    /* read-only filesystem: rely on webhook */
  }
  const hook = process.env.LEAD_WEBHOOK_URL;
  if (hook) {
    try {
      const r = await fetch(hook, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(lead), signal: AbortSignal.timeout(5000) });
      forwarded = r.ok;
    } catch {
      /* ignore */
    }
  }
  return { lead, stored, forwarded };
}
