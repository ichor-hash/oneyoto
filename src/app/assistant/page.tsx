import type { Metadata } from "next";
import Assistant from "@/components/Assistant";

export const metadata: Metadata = {
  title: "AI Career Mentor · Ask About AI Jobs & Courses (LangGraph + Groq)",
  description:
    "Chat with Yoto, the AI career mentor built with LangGraph and Groq (bring your own key). Ask about top AI jobs in India and Agentic AI, FDE and AI·ML·DL courses, and watch Graphify cut prompt tokens live.",
  alternates: { canonical: "/assistant" },
};

export default function AssistantPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <div className="mb-8 text-center">
        <p className="chip bg-emerald-100 text-emerald-700">🤖 LangGraph agent · Groq BYOK · Graphify context</p>
        <h1 className="mt-3 font-display text-4xl font-extrabold text-ink md:text-5xl">
          Your <span className="grad-text">AI career mentor</span>, open 24×7
        </h1>
        <p className="mx-auto mt-3 max-w-3xl text-slate-600">
          The agent runs <b>classify → retrieve → generate → funnel nudge</b>. In <b>Normal</b> mode it reads the whole knowledge base on every question. In <b>Graphify</b> mode it walks a knowledge graph and reads only the relevant sections. Compare both and watch the token meter.
        </p>
      </div>
      <Assistant />
    </div>
  );
}
