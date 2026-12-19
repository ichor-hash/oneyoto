import profile from "@/data/profile.json";

export const WHATSAPP = profile.whatsapp;
export const WHATSAPP_DISPLAY = profile.whatsappDisplay;

/** wa.me deep link with a pre-filled enquiry message */
export const whatsappLink = (text: string) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;

export type WaTopic = { id: string; label: string; emoji: string; message: (ctx: { name?: string; course?: string }) => string };

const hi = (name?: string) => `Hi Srinivasan,${name ? ` this is ${name}.` : ""}`;

export const WA_TOPICS: WaTopic[] = [
  {
    id: "course",
    label: "Course / batch enquiry",
    emoji: "📘",
    message: ({ name, course }) =>
      `${hi(name)} I'm interested in ${course ? `the ${course} program` : "your AI courses"}. Please share the next batch dates, mode (online/offline) and fees.`,
  },
  {
    id: "career",
    label: "AI career guidance",
    emoji: "🎯",
    message: ({ name }) => `${hi(name)} I'd like guidance on getting into a top AI role (Agentic AI / FDE / ML). Can we talk?`,
  },
  {
    id: "corporate",
    label: "Corporate team training",
    emoji: "🏢",
    message: ({ name, course }) =>
      `${hi(name)} I'm looking for Agentic AI / GenAI training for our team${course ? ` (interested in ${course})` : ""}. Team size: __. Preferred dates: __.`,
  },
  {
    id: "consulting",
    label: "Agentic AI consulting / project",
    emoji: "🤖",
    message: ({ name }) => `${hi(name)} We want to build an Agentic AI solution. Can we book the free readiness diagnostic?`,
  },
  {
    id: "campus",
    label: "College FDP / student bootcamp",
    emoji: "🎓",
    message: ({ name }) => `${hi(name)} I'm from a college and interested in an AI Faculty Development Program / student bootcamp. Please share details.`,
  },
];

/** fire-and-forget funnel event (forwarded to LEAD_WEBHOOK_URL server-side) */
export function trackWhatsApp(topic: string, source: string) {
  try {
    const body = JSON.stringify({ event: "whatsapp_click", topic, source, page: window.location.pathname });
    if (!navigator.sendBeacon?.("/api/track", new Blob([body], { type: "application/json" }))) {
      fetch("/api/track", { method: "POST", body, headers: { "content-type": "application/json" }, keepalive: true }).catch(() => {});
    }
  } catch {
    /* never block the click */
  }
}
