import profileJson from "@/data/profile.json";
import coursesJson from "@/data/courses.json";
import careersJson from "@/data/careers.json";

export const profile = profileJson;
export const careers = careersJson;

export type Module = {
  no: number;
  title: string;
  hours: number;
  startFrom: string;
  topics: string[];
  lab: string;
  breakIt: string;
  deliverable: string;
};
export type Course = {
  slug: string;
  code: string;
  title: string;
  tagline: string;
  hours: number;
  format: string;
  level: string;
  audience: string;
  prerequisites: string;
  colors: [string, string];
  hook: string;
  roles: string[];
  outcomes: string[];
  tools: string[];
  modules: Module[];
  capstones: string[];
  certification: string;
};
export const courses = coursesJson as Course[];
export const courseBySlug = (slug: string) => courses.find((c) => c.slug === slug);

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://oneyoto.vercel.app";
export const EMAIL = profile.email;
export const LINKEDIN = profile.linkedin;
export const mailto = (subject: string, body = "") =>
  `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ""}`;

export const grad = (c: string[], deg = 120) => ({ backgroundImage: `linear-gradient(${deg}deg, ${c[0]}, ${c[1]})` });

/** the 3 flagship programmes requested + "top role" programmes */
export const FLAGSHIP = ["ai-ml-dl-mastery-40hr", "agentic-ai-developer-60hr", "forward-deployed-engineer-30hr"];

export { WHATSAPP, WHATSAPP_DISPLAY, whatsappLink } from "./whatsapp";
