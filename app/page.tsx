import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { HeroSection } from "@/components/sections/hero";
import { WhatWereBuilding } from "@/components/sections/what-were-building";
import { HowItWorks } from "@/components/sections/how-it-works";
import { WhyChooseUs } from "@/components/sections/why-choose-us";
import { TeamSection } from "@/components/sections/team";
import { EarlyCommunity } from "@/components/sections/early-community";
import { EarlyCommunityData } from "@/components/sections/early-community-data";
import { JoinBeforeLaunch } from "@/components/sections/join-before-launch";
import { FaqSection } from "@/components/sections/faq";
import { SITE_NAME, SITE_DESCRIPTION, SITE_TAGLINE } from "@/lib/constants";
import { Suspense } from "react";

export const revalidate = 60; // Cache this page for 60 seconds (ISR) to prevent slow DB cold starts

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <WhatWereBuilding />
        <HowItWorks />
        <WhyChooseUs />
        <TeamSection />
        <Suspense fallback={<EarlyCommunity creatorCount={142} businessCount={38} />}>
          <EarlyCommunityData />
        </Suspense>
        <FaqSection />
        <JoinBeforeLaunch />
      </main>
      <Footer />

      {/* ============================================================ */}
      {/* SEO: WebSite Schema — Tells Google/AI this IS the official WeColax website */}
      {/* ============================================================ */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            "@id": "https://wecolax.com/#website",
            name: SITE_NAME,
            alternateName: ["WeColax.com", "wecolax", "WeColax App"],
            url: "https://wecolax.com",
            description: SITE_DESCRIPTION,
            publisher: {
              "@id": "https://wecolax.com/#organization",
            },
            potentialAction: {
              "@type": "SearchAction",
              target: {
                "@type": "EntryPoint",
                urlTemplate: "https://wecolax.com/?q={search_term_string}",
              },
              "query-input": "required name=search_term_string",
            },
            inLanguage: "en",
          })
        }}
      />

      {/* ============================================================ */}
      {/* SEO: WebPage Schema — Rich page-level metadata */}
      {/* ============================================================ */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": "https://wecolax.com/#webpage",
            url: "https://wecolax.com",
            name: `${SITE_NAME} — ${SITE_TAGLINE}`,
            description: SITE_DESCRIPTION,
            isPartOf: { "@id": "https://wecolax.com/#website" },
            about: { "@id": "https://wecolax.com/#organization" },
            primaryImageOfPage: {
              "@type": "ImageObject",
              url: "https://wecolax.com/seo/og-image.jpeg",
            },
            inLanguage: "en",
          })
        }}
      />

      {/* ============================================================ */}
      {/* SEO: BreadcrumbList Schema — Navigation structure for search results */}
      {/* ============================================================ */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Home",
                item: "https://wecolax.com",
              },
              {
                "@type": "ListItem",
                position: 2,
                name: "Join as Business",
                item: "https://wecolax.com/join/business",
              },
              {
                "@type": "ListItem",
                position: 3,
                name: "Join as Creator",
                item: "https://wecolax.com/join/creator",
              },
            ],
          })
        }}
      />

      {/* ============================================================ */}
      {/* SEO: VideoObject Schema for Google Search Console */}
      {/* ============================================================ */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "VideoObject",
            "name": "WeColax Founder Intro",
            "description": "A quick 34-second intro to what we are building at WeColax, the Indian content-creation platform connecting brands with vetted freelance creators.",
            "thumbnailUrl": [
              "https://wecolax.com/seo/og-image.jpeg"
            ],
            "uploadDate": "2024-06-25T08:00:00+05:30",
            "duration": "PT0M34S",
            "contentUrl": "https://wecolax.com/videos/founder-intro.mp4",
            "embedUrl": "https://wecolax.com",
            "publisher": {
              "@id": "https://wecolax.com/#organization",
            }
          })
        }}
      />
    </>
  );
}
