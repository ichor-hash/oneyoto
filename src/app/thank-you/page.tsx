import type { Metadata } from "next";
import ThankYou from "@/components/ThankYou";

export const metadata: Metadata = { title: "Your AI roadmap is on its way", robots: { index: false } };

export default function Page() {
  return <ThankYou />;
}
