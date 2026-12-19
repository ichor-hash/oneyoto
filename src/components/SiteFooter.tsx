import Link from "next/link";
import Image from "next/image";
import { Mail } from "lucide-react";
import Linkedin from "./LinkedinIcon";
import WhatsAppIcon from "./WhatsAppIcon";
import { courses, profile, whatsappLink } from "@/lib/site";

export default function SiteFooter() {
  return (
    <footer className="relative mt-24 overflow-hidden bg-ink text-white">
      <div className="h-2 bg-gradient-to-r from-violet-500 via-pink-500 via-40% via-amber-400 to-emerald-400" />
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-4">
        <div className="md:col-span-1">
          <div className="inline-block rounded-2xl bg-white px-4 py-2">
            <Image src="/images/oneyoto-logo.png" alt="One Yoto" width={110} height={55} className="h-10 w-auto" />
          </div>
          <p className="mt-4 text-sm text-indigo-200">{profile.brandLine}. Founded by {profile.name}, India&apos;s hands-on Agentic AI trainer & consultant.</p>
          <p className="mt-4 font-display text-lg font-bold text-yoto">&ldquo;{profile.hook}&rdquo;</p>
        </div>
        <div>
          <p className="mb-3 font-bold text-amber-300">Programs</p>
          <ul className="space-y-2 text-sm text-indigo-100">
            {courses.map((c) => (
              <li key={c.slug}>
                <Link href={`/courses/${c.slug}`} className="hover:text-white">
                  {c.title} · {c.hours}h
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="mb-3 font-bold text-pink-300">Explore</p>
          <ul className="space-y-2 text-sm text-indigo-100">
            {[
              ["Top AI jobs in India", "/careers"],
              ["AI Career Compass quiz", "/careers#compass"],
              ["Ask the AI Mentor", "/assistant"],
              ["Graphify Token Lab", "/token-lab"],
              ["Consulting & corporate training", "/consulting"],
              ["The Agentic AI Journal", "/blog"],
              ["About Srinivasan", "/about"],
            ].map(([l, h]) => (
              <li key={h}>
                <Link href={h} className="hover:text-white">
                  {l}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="mb-3 font-bold text-emerald-300">Talk to Srinivasan</p>
          <a href={`mailto:${profile.email}`} className="flex items-center gap-2 text-sm hover:text-yoto">
            <Mail size={16} /> {profile.email}
          </a>
          <a href={whatsappLink("Hi Srinivasan, I found you on the One Yoto website and have a question about AI courses.")} target="_blank" rel="noopener" className="mt-3 flex items-center gap-2 text-sm hover:text-[#25D366]">
            <WhatsAppIcon size={16} /> WhatsApp {profile.whatsappDisplay}
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener" className="mt-3 inline-flex items-center gap-2 rounded-full bg-[#0A66C2] px-4 py-2 text-sm font-bold">
            <Linkedin size={16} /> Connect on LinkedIn
          </a>
          <p className="mt-4 text-xs text-indigo-300">Chennai · Delivering across India & online worldwide · English & தமிழ்</p>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-6 text-center text-xs text-indigo-300">
        <p className="mx-auto max-w-5xl">
          {profile.keywords.join(" · ")}
        </p>
        <p className="mt-3">© One Yoto · An Agentic AI Product Development Company · All rights reserved.</p>
      </div>
    </footer>
  );
}
