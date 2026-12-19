import "server-only";
import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";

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

// Local JSON-lines store. On serverless hosts (read-only disk) set LEAD_WEBHOOK_URL
// (n8n / Zapier / Google Apps Script) and leads are forwarded there as well.
const FILE = path.join(process.cwd(), "data", "leads.jsonl");

export const referralCode = (email: string) =>
  "Y" + crypto.createHash("sha256").update(email.toLowerCase().trim()).digest("hex").slice(0, 7).toUpperCase();

export async function readLeads(): Promise<Lead[]> {
  try {
    const raw = await fs.readFile(FILE, "utf8");
    return raw.split("\n").filter(Boolean).map((l) => JSON.parse(l) as Lead);
  } catch {
    return [];
  }
}

export async function saveLead(input: Omit<Lead, "code" | "at">): Promise<{ lead: Lead; stored: boolean; forwarded: boolean }> {
  const lead: Lead = { ...input, code: referralCode(input.email), at: new Date().toISOString() };
  let stored = false;
  let forwarded = false;
  try {
    await fs.mkdir(path.dirname(FILE), { recursive: true });
    await fs.appendFile(FILE, JSON.stringify(lead) + "\n");
    stored = true;
  } catch {
    /* read-only filesystem: rely on webhook */
  }
  const hook = process.env.LEAD_WEBHOOK_URL;
  if (hook) {
    try {
      const r = await fetch(hook, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(lead) });
      forwarded = r.ok;
    } catch {
      /* ignore */
    }
  }
  return { lead, stored, forwarded };
}
