import type { Metadata } from "next";
import { Bricolage_Grotesque, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import LeadProvider from "@/components/LeadProvider";
import Engagement from "@/components/Engagement";
import WhatsAppWidget from "@/components/WhatsAppWidget";
import { SITE_URL, profile } from "@/lib/site";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta" });
const bricolage = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-bricolage" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Srinivasan Ramanujam · India's Agentic AI Trainer & Consultant | One Yoto",
    template: "%s | One Yoto · Srinivasan Ramanujam",
  },
  description:
    "Learn Agentic AI, GenAI, ML & DL the reverse-engineering way with Srinivasan Ramanujam, founder of One Yoto. 95,000+ professionals and students trained. Free course TOCs for AI·ML·DL (40h), Agentic AI Developer (60h), Forward Deployed Engineer (30h) and top AI careers in India.",
  keywords: profile.keywords,
  authors: [{ name: profile.name, url: profile.linkedin }],
  creator: profile.name,
  // Google Search Console ownership check for https://oneyoto.vercel.app
  verification: { google: "4lgrMUDSKkFokUD7byk_pyaq8ixgYoFfHZJXqwMRkS4" },
  openGraph: {
    type: "website",
    siteName: "One Yoto",
    title: "Don't learn AI. Reverse-engineer it. | Srinivasan Ramanujam, One Yoto",
    description: "India's go-to place for AI careers: ranked AI jobs, free colourful course TOCs, an AI career mentor, and Agentic AI training and consulting.",
    images: [{ url: "/images/srinivasan-headshot.jpg", width: 900, height: 900, alt: profile.name }],
  },
  twitter: { card: "summary_large_image", images: ["/images/srinivasan-headshot.jpg"] },
  alternates: { canonical: "/" },
  icons: { icon: "/images/oneyoto-logo.png" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#srinivasan`,
      name: profile.name,
      jobTitle: "Agentic AI Trainer & Consultant, Founder of One Yoto",
      email: `mailto:${profile.email}`,
      image: `${SITE_URL}/images/srinivasan-headshot.jpg`,
      sameAs: [profile.linkedin],
      worksFor: { "@id": `${SITE_URL}/#oneyoto` },
      knowsAbout: profile.expertise,
      knowsLanguage: profile.languages,
      address: { "@type": "PostalAddress", addressLocality: "Chennai", addressRegion: "Tamil Nadu", addressCountry: "IN" },
    },
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#oneyoto`,
      name: "One Yoto",
      description: profile.brandLine,
      url: SITE_URL,
      logo: `${SITE_URL}/images/oneyoto-logo.png`,
      email: profile.email,
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        telephone: `+${profile.whatsapp}`,
        email: profile.email,
        availableLanguage: ["English", "Tamil"],
        areaServed: "IN",
      },
      founder: { "@id": `${SITE_URL}/#srinivasan` },
      sameAs: [profile.linkedin],
    },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={`${jakarta.variable} ${bricolage.variable}`}>
      <body className="antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
        <LeadProvider>
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
          <Engagement />
          <WhatsAppWidget />
        </LeadProvider>
      </body>
    </html>
  );
}
