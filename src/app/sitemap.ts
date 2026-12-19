import type { MetadataRoute } from "next";
import { SITE_URL, courses } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/courses", "/careers", "/assistant", "/token-lab", "/consulting", "/about"];
  return [
    ...pages.map((p) => ({ url: `${SITE_URL}${p}`, changeFrequency: "weekly" as const, priority: p === "" ? 1 : 0.8 })),
    ...courses.map((c) => ({ url: `${SITE_URL}/courses/${c.slug}`, changeFrequency: "monthly" as const, priority: 0.9 })),
  ];
}
