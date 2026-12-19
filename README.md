# One Yoto · AI Careers & Agentic AI Training (Next.js + LangGraph + Graphify)

Marketing site and lead funnel for **Srinivasan Ramanujam / One Yoto**, plus a measured case study of
**Graphify token optimisation** compared with normal full-context prompting.

## Run it

```bash
npm install
npm run dev            # http://localhost:3000
# production
npm run build && npm start
```

Optional environment variables (`.env.local`):

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical URL for SEO, sitemap and JSON-LD (default `https://www.oneyoto.in`) |
| `KV_REST_API_URL` / `KV_REST_API_TOKEN` | Upstash Redis (set automatically by Vercel → Storage → Upstash for Redis; `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN` also work). Stores leads, WhatsApp clicks and referral counts. **Needed on Vercel**, where the disk is read-only |
| `ADMIN_TOKEN` | Password for the private `/admin` leads page (and `GET /api/leads` with header `x-admin-token`) |
| `LEAD_WEBHOOK_URL` | Every lead and WhatsApp click is also POSTed here, and the referral count is read from it (`GET ?code=`). Use the Google Apps Script in `scripts/google-apps-script.gs` deployed as a web app on the leads sheet. **Required on Vercel/serverless**, where the disk is read-only |

Leads are appended to `data/leads.jsonl` when the disk is writable (git-ignored).

## Pages

| Route | What it does |
|---|---|
| `/` | Hero, client marquee, top AI roles, flagship programs, reverse-engineering method, photos, funnel loop, One Yoto services (cloned from oneyoto.in), Token Lab teaser, FAQ |
| `/courses`, `/courses/[slug]` | 8 detailed, colourful TOCs with lead-gated PDF downloads |
| `/careers` | 9 AI roles ranked for India, with sources and the **AI Career Compass** quiz |
| `/assistant` | **Yoto AI mentor**: LangGraph agent + Groq (**BYOK**), with Normal, Graphify and Compare modes and live token meters |
| `/token-lab` | Benchmark dashboard: Normal vs Graphify (per question, cost, codebase side) |
| `/consulting`, `/about` | Services, journey, clients, books, photos |
| `/thank-you` | Post-download nurture: 7-day challenge plus the **referral loop** (refer 3 friends to unlock a 1:1 session) |
| `/sitemap.xml`, `/robots.txt`, `/llms.txt` | SEO and AI-search (LLM) discoverability |

## Funnel loop

Discover → Compass quiz → gated TOC download (lead captured, referral code issued) → thank-you
(7-day challenge, AI mentor, clarity call) → share link `/?ref=CODE` → a friend lands, and their lead records `ref`
→ `/api/referrals?code=` counts joins → unlocked at 3. Also: sticky CTA bar, exit-intent offer, a CTA in every AI answer
(the LangGraph `funnel_nudge` node).

## AI mentor (LangGraph + Groq BYOK)

`src/lib/agent.ts`: `classify → (retrieve_full | retrieve_graph) → generate (ChatGroq) → funnel_nudge`.
The visitor's Groq key stays in their browser (localStorage). It is sent in the `x-groq-key` header for that request only
and is never stored or logged. Without a key, the agent runs as a dry run and still shows the token comparison.

## Graphify pipeline (single source of truth → everything)

```
src/data/courses.json, profile.json, careers.json, content/source/oneyoto-in-extracted.txt
  └─ npm run corpus     → content/corpus/*.md  +  src/data/full-context.json   (Normal mode context)
  └─ npm run graphify   → graphify update content/corpus  → graph.json → src/data/graph-index.json
  └─ npm run pdfs       → public/pdfs/*.pdf  (python3 + reportlab, colourful branded TOCs)
  └─ npm run benchmark  → src/data/benchmark.json  (shown on /token-lab)
npm run content         # all four steps
```

Requires the Graphify CLI: `uv tool install graphifyy` (Python ≥ 3.11). The markdown graph is built from headings and
links with **0 LLM tokens**. `src/lib/graph-retriever.ts` mirrors `graphify query` → `graphify section`.

## Editing content

Edit the JSON files in `src/data/` and run `npm run content`. The website, PDFs, AI mentor knowledge and benchmark all
update together. Photos live in `public/images/`.
