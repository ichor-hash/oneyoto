"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Download, Lock, LogOut, Mail, RefreshCw } from "lucide-react";

type Lead = { name: string; email: string; role: string; interest: string; source: string; ref: string | null; code: string; at: string };
type Evt = { type: string; topic: string; source: string; page: string; at: string };
type Data = { leads: Lead[]; events: Evt[]; storage: string };

const KEY = "yoto_admin_token";
const DAY = 86_400_000;

const fmt = (iso: string) =>
  new Date(iso).toLocaleString("en-IN", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit", timeZone: "Asia/Kolkata" });

function tally<T>(rows: T[], key: (r: T) => string) {
  const m = new Map<string, number>();
  rows.forEach((r) => {
    const k = key(r) || "(none)";
    m.set(k, (m.get(k) ?? 0) + 1);
  });
  return [...m.entries()].sort((a, b) => b[1] - a[1]);
}

function csv(leads: Lead[]) {
  const cols: (keyof Lead)[] = ["at", "name", "email", "role", "interest", "source", "ref", "code"];
  const esc = (v: unknown) => `"${String(v ?? "").replace(/"/g, '""')}"`;
  return [cols.join(","), ...leads.map((l) => cols.map((c) => esc(c === "at" ? fmt(l.at) : l[c])).join(","))].join("\n");
}

export default function LeadsAdmin() {
  const [token, setToken] = useState("");
  const [input, setInput] = useState("");
  const [data, setData] = useState<Data | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [now, setNow] = useState(0);

  const load = useCallback(async (t: string) => {
    setLoading(true);
    setError("");
    try {
      const r = await fetch("/api/leads", { headers: { "x-admin-token": t }, cache: "no-store" });
      if (r.status === 401) {
        localStorage.removeItem(KEY);
        setToken("");
        setData(null);
        setError("That admin password is not right.");
        return;
      }
      setData((await r.json()) as Data);
      setNow(Date.now());
      localStorage.setItem(KEY, t);
      setToken(t);
    } catch {
      setError("Could not load leads. Check your connection and try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const saved = localStorage.getItem(KEY);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- read the saved password once
    if (saved) void load(saved);
  }, [load]);

  const stats = useMemo(() => {
    if (!data) return null;
    const week = data.leads.filter((l) => now - new Date(l.at).getTime() < 7 * DAY).length;
    const today = data.leads.filter((l) => now - new Date(l.at).getTime() < DAY).length;
    return {
      total: data.leads.length,
      today,
      week,
      referred: data.leads.filter((l) => l.ref).length,
      clicks: data.events.length,
      byInterest: tally(data.leads, (l) => l.interest),
      bySource: tally(data.leads, (l) => l.source),
      byTopic: tally(data.events, (e) => e.topic),
      topReferrers: tally(data.leads.filter((l) => l.ref), (l) => l.ref ?? ""),
    };
  }, [data, now]);

  function download() {
    if (!data) return;
    const url = URL.createObjectURL(new Blob(["\ufeff" + csv(data.leads)], { type: "text/csv;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `oneyoto-leads-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  if (!token || !data || !stats) {
    return (
      <section className="mx-auto max-w-md px-4 py-20">
        <form
          className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm"
          onSubmit={(e) => {
            e.preventDefault();
            if (input.trim()) void load(input.trim());
          }}
        >
          <Lock className="h-8 w-8 text-violet-600" />
          <h1 className="mt-4 font-display text-2xl font-bold text-slate-900">Leads</h1>
          <p className="mt-1 text-sm text-slate-600">Private page. Enter your admin password.</p>
          <input
            type="password"
            autoComplete="current-password"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="mt-6 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-violet-500"
            placeholder="Admin password"
          />
          {error && <p className="mt-3 text-sm text-rose-600">{error}</p>}
          <button disabled={loading} className="mt-4 w-full rounded-xl bg-violet-600 px-4 py-3 font-semibold text-white disabled:opacity-60">
            {loading ? "Opening…" : "Open"}
          </button>
        </form>
      </section>
    );
  }

  const tiles = [
    ["Total leads", stats.total],
    ["Last 24 hours", stats.today],
    ["Last 7 days", stats.week],
    ["Came from a referral", stats.referred],
    ["WhatsApp clicks", stats.clicks],
  ] as const;

  return (
    <section className="mx-auto max-w-7xl px-4 py-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-bold text-slate-900">Leads</h1>
          <p className="text-sm text-slate-500">Updated {fmt(new Date(now).toISOString())} · stored in {data.storage === "upstash" ? "Upstash Redis" : "a local file (not saved on Vercel)"}</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => void load(token)} className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold">
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} /> Refresh
          </button>
          <button onClick={download} className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-4 py-2 text-sm font-semibold text-white">
            <Download className="h-4 w-4" /> Download CSV
          </button>
          <button
            onClick={() => {
              localStorage.removeItem(KEY);
              setToken("");
              setData(null);
            }}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold"
          >
            <LogOut className="h-4 w-4" /> Sign out
          </button>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-5">
        {tiles.map(([label, n]) => (
          <div key={label} className="rounded-2xl border border-slate-200 bg-white p-4">
            <div className="text-3xl font-bold text-slate-900">{n}</div>
            <div className="text-sm text-slate-500">{label}</div>
          </div>
        ))}
      </div>

      <div className="mt-6 grid gap-3 md:grid-cols-4">
        {(
          [
            ["Interested in", stats.byInterest],
            ["Button that brought them", stats.bySource],
            ["WhatsApp clicks by topic", stats.byTopic],
            ["Top referrers (code)", stats.topReferrers],
          ] as const
        ).map(([title, rows]) => (
          <div key={title} className="rounded-2xl border border-slate-200 bg-white p-4">
            <h2 className="text-sm font-semibold text-slate-700">{title}</h2>
            {rows.length === 0 ? (
              <p className="mt-2 text-sm text-slate-400">Nothing yet</p>
            ) : (
              <ul className="mt-2 space-y-1 text-sm">
                {rows.slice(0, 8).map(([k, n]) => (
                  <li key={k} className="flex justify-between gap-2">
                    <span className="truncate text-slate-600">{k}</span>
                    <span className="font-semibold text-slate-900">{n}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>

      <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
        <table className="w-full min-w-[900px] text-left text-sm">
          <thead className="bg-slate-900 text-white">
            <tr>
              {["When (IST)", "Name", "Email", "Role", "Interested in", "Button", "Referred by", ""].map((h) => (
                <th key={h} className="px-3 py-2 font-semibold">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.leads.length === 0 && (
              <tr>
                <td colSpan={8} className="px-3 py-8 text-center text-slate-400">No leads yet. They appear here as soon as someone downloads a PDF.</td>
              </tr>
            )}
            {data.leads.map((l, i) => (
              <tr key={`${l.email}-${l.at}-${i}`} className="border-t border-slate-100 even:bg-slate-50">
                <td className="whitespace-nowrap px-3 py-2 text-slate-500">{fmt(l.at)}</td>
                <td className="px-3 py-2 font-medium text-slate-900">{l.name}</td>
                <td className="px-3 py-2 text-slate-700">{l.email}</td>
                <td className="px-3 py-2 text-slate-600">{l.role}</td>
                <td className="px-3 py-2 text-slate-600">{l.interest}</td>
                <td className="px-3 py-2 text-slate-600">{l.source}</td>
                <td className="px-3 py-2 text-slate-600">{l.ref ?? ""}</td>
                <td className="px-3 py-2">
                  <a
                    href={`mailto:${l.email}?subject=${encodeURIComponent("Your One Yoto AI roadmap")}&body=${encodeURIComponent(`Hi ${l.name},\n\nThanks for downloading the ${l.interest || "course"} TOC from One Yoto.\n\n`)}`}
                    className="inline-flex items-center gap-1 text-violet-700 hover:underline"
                  >
                    <Mail className="h-4 w-4" /> Email
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
