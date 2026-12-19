import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BookOpen, Compass, GraduationCap, Home } from "lucide-react";
import { profile } from "@/lib/site";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

const LINKS = [
  { href: "/blog", label: "The Agentic AI Journal", note: "Daily notes on building and teaching AI", icon: BookOpen },
  { href: "/courses", label: "Courses and free TOCs", note: "8 programmes, every outline downloadable", icon: GraduationCap },
  { href: "/careers", label: "Top AI careers in India", note: "9 roles ranked, with a 2-minute quiz", icon: Compass },
  { href: "/", label: "Home", note: "Start from the beginning", icon: Home },
];

export default function NotFound() {
  return (
    <section className="relative overflow-hidden">
      <div className="blob left-0 top-0 h-72 w-72 bg-pink-300" />
      <div className="blob right-0 top-10 h-72 w-72 bg-violet-300" />
      <div className="relative mx-auto flex max-w-3xl flex-col items-center px-4 py-16 text-center">
        <Image src={profile.photos.headshot} alt={profile.name} width={96} height={96} className="h-24 w-24 rounded-full border-4 border-white object-cover shadow-lg" />
        <p className="mt-6 font-display text-7xl font-extrabold grad-text">404</p>
        <h1 className="mt-2 font-display text-3xl font-extrabold text-ink sm:text-4xl">This page isn&apos;t here</h1>
        <p className="mt-3 max-w-xl text-lg text-slate-700">
          The link may be old or mistyped. A good engineer would reverse-engineer the URL. A faster one picks from below.
        </p>
        <div className="mt-8 grid w-full gap-4 text-left sm:grid-cols-2">
          {LINKS.map(({ href, label, note, icon: Icon }) => (
            <Link key={href} href={href} className="card group flex items-start gap-3 p-5">
              <Icon className="mt-0.5 shrink-0 text-violet-600" size={22} />
              <span>
                <span className="block font-bold text-ink group-hover:text-violet-700">{label}</span>
                <span className="block text-sm text-slate-600">{note}</span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
