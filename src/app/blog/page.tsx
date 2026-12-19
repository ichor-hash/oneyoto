import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, Clock, Rss } from "lucide-react";
import { aiArtDataUrl } from "@/lib/ai-art";
import { dayNumber, fmtDate, posts } from "@/lib/blog";
import { SITE_URL, profile } from "@/lib/site";

export const metadata: Metadata = {
  title: "The Agentic AI Journal: Daily Notes from a Trainer and Builder",
  description:
    "Srinivasan Ramanujam's daily journal on Agentic AI, LangGraph, GenAI training and AI careers in India: what he built, what broke, and what it teaches.",
  alternates: { canonical: "/blog", types: { "application/rss+xml": "/blog/rss.xml" } },
};

export default function BlogIndex() {
  const [latest, ...rest] = posts;
  const ld = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "The Agentic AI Journal",
    url: `${SITE_URL}/blog`,
    author: { "@type": "Person", name: profile.name, url: profile.linkedin },
    publisher: { "@type": "Organization", name: "One Yoto", logo: `${SITE_URL}/images/oneyoto-logo.png` },
    blogPost: posts.slice(0, 20).map((p) => ({
      "@type": "BlogPosting",
      headline: p.title,
      url: `${SITE_URL}/blog/${p.slug}`,
      datePublished: p.date,
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <section className="relative overflow-hidden">
        <div className="blob left-0 top-0 h-72 w-72 bg-pink-300" />
        <div className="blob right-10 top-10 h-72 w-72 bg-violet-300" />
        <div className="relative mx-auto flex max-w-5xl flex-col items-center gap-6 px-4 py-14 text-center">
          <Image src={profile.photos.headshot} alt={profile.name} width={96} height={96} className="h-24 w-24 rounded-full border-4 border-white object-cover shadow-lg" priority />
          <p className="chip bg-white text-violet-700 shadow">Daily journal · Build in public</p>
          <h1 className="font-display text-4xl font-extrabold text-ink sm:text-5xl">
            The <span className="grad-text">Agentic AI</span> Journal
          </h1>
          <p className="max-w-2xl text-lg text-slate-700">
            What I built today, what broke, and what it teaches. Notes from the training room and the terminal, written for people building an AI career in India.
          </p>
          <a href="/blog/rss.xml" className="inline-flex items-center gap-2 text-sm font-bold text-slate-600 hover:text-violet-700">
            <Rss size={16} /> Follow by RSS
          </a>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 pb-16">
        <Link href={`/blog/${latest.slug}`} className="card group grid overflow-hidden p-0 md:grid-cols-[1fr_1.2fr]">
          <Banner slug={latest.slug} />
          <div className="p-6 sm:p-8">
            <p className="text-sm font-bold text-pink-600">Latest · Day {dayNumber(latest)}</p>
            <h2 className="mt-2 font-display text-2xl font-extrabold text-ink group-hover:text-violet-700 sm:text-3xl">{latest.title}</h2>
            <p className="mt-3 text-slate-700">{latest.description}</p>
            <Meta date={latest.date} minutes={latest.minutes} />
            <span className="mt-4 inline-flex items-center gap-1 font-bold text-violet-700">
              Read the entry <ArrowRight size={16} />
            </span>
          </div>
        </Link>

        {rest.length > 0 && (
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {rest.map((p) => (
              <Link key={p.slug} href={`/blog/${p.slug}`} className="card group overflow-hidden p-0">
                <Banner slug={p.slug} small />
                <div className="p-6">
                <p className="text-sm font-bold text-pink-600">Day {dayNumber(p)}</p>
                <h2 className="mt-1 font-display text-xl font-extrabold text-ink group-hover:text-violet-700">{p.title}</h2>
                <p className="mt-2 text-slate-700">{p.description}</p>
                <Meta date={p.date} minutes={p.minutes} />
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </>
  );
}

// Card image: the post's AI background with the One Yoto logo and Srinivasan's photo.
function Banner({ slug, small = false }: { slug: string; small?: boolean }) {
  return (
    <div
      className={`relative flex items-center justify-center ${small ? "h-40" : "min-h-56"}`}
      style={{ backgroundImage: `url(${aiArtDataUrl(slug, 900, 500)})`, backgroundSize: "cover", backgroundPosition: "center" }}
    >
      <span className="absolute left-4 top-4 rounded-xl bg-white px-2 py-1">
        <Image src="/images/oneyoto-logo.png" alt="One Yoto" width={32} height={30} className="h-6 w-auto" />
      </span>
      <div className="rounded-full bg-gradient-to-br from-violet-600 via-pink-500 to-amber-400 p-1 shadow-xl">
        <Image src={profile.photos.headshot} alt={profile.name} width={140} height={140} className={`${small ? "h-20 w-20" : "h-32 w-32"} rounded-full object-cover`} />
      </div>
    </div>
  );
}

function Meta({ date, minutes }: { date: string; minutes: number }) {
  return (
    <p className="mt-4 flex flex-wrap items-center gap-4 text-sm text-slate-500">
      <span className="inline-flex items-center gap-1">
        <CalendarDays size={14} /> {fmtDate(date)}
      </span>
      <span className="inline-flex items-center gap-1">
        <Clock size={14} /> {minutes} min read
      </span>
    </p>
  );
}
