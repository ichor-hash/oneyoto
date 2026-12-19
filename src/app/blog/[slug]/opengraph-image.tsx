import { ImageResponse } from "next/og";
import fs from "node:fs/promises";
import path from "node:path";
import { aiArtDataUrl } from "@/lib/ai-art";
import { dayNumber, fmtDate, postBySlug, posts } from "@/lib/blog";
import { SITE_URL, profile } from "@/lib/site";

// Social/Google share image for each journal entry: AI network background (unique per post),
// One Yoto logo, Srinivasan's photo, the title and the date. Built at deploy time.
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "The Agentic AI Journal by Srinivasan Ramanujam, One Yoto";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

// Literal paths so Vercel's file tracing bundles these images with the function.
const PHOTO = path.join(process.cwd(), "public/images/srinivasan-headshot.jpg");
const LOGO = path.join(process.cwd(), "public/images/oneyoto-logo.png");
const asDataUrl = async (file: string, mime: string) => `data:${mime};base64,${(await fs.readFile(file)).toString("base64")}`;

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const p = postBySlug((await params).slug) ?? posts[0];
  const [photo, logo] = await Promise.all([asDataUrl(PHOTO, "image/jpeg"), asDataUrl(LOGO, "image/png")]);
  const fontSize = p.title.length > 60 ? 50 : p.title.length > 42 ? 58 : 66;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", fontFamily: "sans-serif" }}>
        <img src={aiArtDataUrl(p.slug)} width={1200} height={630} style={{ position: "absolute", top: 0, left: 0 }} alt="" />
        <div style={{ position: "absolute", top: 0, left: 0, width: 1200, height: 630, display: "flex", background: "linear-gradient(90deg, rgba(10,8,30,0.88) 0%, rgba(10,8,30,0.55) 55%, rgba(10,8,30,0) 100%)" }} />
        <div style={{ position: "relative", display: "flex", flexDirection: "column", justifyContent: "space-between", width: 800, height: 630, padding: "48px 56px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div style={{ display: "flex", background: "#fff", borderRadius: 18, padding: "6px 12px" }}>
              <img src={logo} width={63} height={60} alt="" />
            </div>
            <div style={{ display: "flex", flexDirection: "column", color: "#fff" }}>
              <div style={{ fontSize: 26, fontWeight: 800 }}>The Agentic AI Journal</div>
              <div style={{ fontSize: 20, opacity: 0.8 }}>{`Day ${dayNumber(p)} · ${fmtDate(p.date)}`}</div>
            </div>
          </div>
          <div style={{ display: "flex", fontSize, fontWeight: 800, lineHeight: 1.1, color: "#fff", letterSpacing: -1 }}>{p.title}</div>
          <div style={{ display: "flex", alignItems: "center", gap: 14, color: "#fff" }}>
            <div style={{ display: "flex", height: 6, width: 120, borderRadius: 3, background: "linear-gradient(90deg, #7C3AED, #EC4899, #F59E0B)" }} />
            <div style={{ fontSize: 22, fontWeight: 700 }}>{`${SITE_URL.replace(/^https?:\/\/(www\.)?/, "")} · Learn AI by reverse-engineering it`}</div>
          </div>
        </div>
        <div style={{ position: "absolute", right: 70, top: 145, display: "flex", padding: 8, borderRadius: 999, background: "linear-gradient(135deg, #7C3AED, #EC4899, #F59E0B)" }}>
          <img src={photo} width={300} height={300} style={{ borderRadius: 999, objectFit: "cover" }} alt="" />
        </div>
        <div style={{ position: "absolute", right: 60, top: 470, display: "flex", flexDirection: "column", alignItems: "center", width: 336, color: "#fff" }}>
          <div style={{ fontSize: 26, fontWeight: 800 }}>{profile.name}</div>
          <div style={{ fontSize: 19, opacity: 0.85 }}>Agentic AI Trainer & Consultant</div>
        </div>
      </div>
    ),
    size,
  );
}
