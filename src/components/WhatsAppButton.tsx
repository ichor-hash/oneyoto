"use client";

import WhatsAppIcon from "./WhatsAppIcon";
import { WA_TOPICS, trackWhatsApp, whatsappLink } from "@/lib/whatsapp";

/** Inline WhatsApp CTA with a pre-filled message for the given topic. */
export default function WhatsAppButton({
  topic = "course",
  course,
  text,
  source,
  label = "WhatsApp enquiry",
  className = "btn text-white",
  bg = "#25D366",
}: {
  topic?: string;
  course?: string;
  text?: string;
  source: string;
  label?: string;
  className?: string;
  bg?: string;
}) {
  const t = WA_TOPICS.find((x) => x.id === topic) ?? WA_TOPICS[0];
  const href = whatsappLink(text ?? t.message({ course }));
  return (
    <a href={href} target="_blank" rel="noopener" onClick={() => trackWhatsApp(topic, source)} className={className} style={{ background: bg }}>
      <WhatsAppIcon size={18} /> {label}
    </a>
  );
}
