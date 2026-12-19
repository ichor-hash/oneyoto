import Image from "next/image";
import { Mail } from "lucide-react";
import Linkedin from "./LinkedinIcon";
import WhatsAppButton from "./WhatsAppButton";
import { profile, mailto } from "@/lib/site";

export default function TrainerCard({ accent = ["#7C3AED", "#EC4899"], context = "this program" }: { accent?: string[]; context?: string }) {
  return (
    <div className="card overflow-hidden">
      <div className="grid gap-0 md:grid-cols-[260px_1fr]">
        <div className="relative min-h-64" style={{ backgroundImage: `linear-gradient(160deg, ${accent[0]}, ${accent[1]})` }}>
          <Image src={profile.photos.headshot} alt={`${profile.name}, Agentic AI trainer`} fill sizes="260px" className="object-cover mix-blend-normal" />
        </div>
        <div className="p-7">
          <p className="chip bg-amber-100 text-amber-800">Your trainer for {context}</p>
          <h3 className="mt-3 font-display text-3xl font-extrabold text-ink">{profile.name}</h3>
          <p className="font-bold" style={{ color: accent[0] }}>
            Founder, One Yoto · Agentic AI Trainer & Consultant
          </p>
          <p className="mt-3 text-slate-600">
            25+ years building software at IBM, Thomson Reuters, Infosys, Accenture and TCS. 8 years teaching it.{" "}
            <b>95,000+ professionals and students and 1,000+ educators</b> trained (5,000+ at Hexaware alone), with teams from HP, Hexaware, AstraZeneca, John Deere, Amdocs and Timken.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a href={mailto(`Enquiry about ${context}`)} className="btn btn-primary !py-2.5 text-sm">
              <Mail size={16} /> {profile.email}
            </a>
            <WhatsAppButton source="trainer-card" topic="course" course={context === "your AI journey" ? undefined : context} label="WhatsApp me" className="btn !py-2.5 text-sm text-white" />
            <a href={profile.linkedin} target="_blank" rel="noopener" className="btn !py-2.5 text-sm text-white" style={{ background: "#0A66C2" }}>
              <Linkedin size={16} /> Connect on LinkedIn
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
