import type { Metadata } from "next";
import { Syne, Plus_Jakarta_Sans, Geist_Mono } from "next/font/google";
import { SITE_NAME, SITE_DESCRIPTION, SITE_TAGLINE, SOCIAL_LINKS } from "@/lib/constants";
import { ThemeScript } from "@/components/theme-script";
import { QueryProvider } from "@/components/providers/query-provider";
import { SplashCursorWrapper } from "@/components/ui/splash-cursor-wrapper";
import { Toaster } from "@/components/ui/sonner";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";

const syne = Syne({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://wecolax.com"),
  title: {
    default: `${SITE_NAME} — ${SITE_TAGLINE}`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: [
    // Brand name variations and misspellings (most important for brand search)
    "WeColax", "wecolax", "WeColax.com", "wecolax.com", "wecollax", "wecolab", "wecolax app", "wecolax platform",
    "wecolax marketplace", "wecolax content", "wecolax india",
    // Core service keywords
    "content creator marketplace", "content creator platform", "hire content creator",
    "freelance content creator", "UGC creator", "UGC platform", "UGC marketplace",
    // Content type keywords
    "hire videographer", "hire photographer", "reels creator", "video editor",
    "drone videography", "product photography", "social media content",
    // Industry keywords
    "restaurant content creator", "hotel content creator", "real estate videographer",
    "fashion content creator", "beauty content creator", "food photography",
    // Location keywords
    "content creator India", "content creator Mumbai", "content creator Bangalore", 
    "content creator Kerala", "content creator Delhi", "freelance creator India",
    // Feature keywords
    "escrow payment creator", "vetted content creators", "secure creator payments",
    "brand collaboration platform", "content creation agency alternative",
  ],
  authors: [{ name: SITE_NAME, url: "https://wecolax.com" }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "Business",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: "/",
    languages: {
      "en": "/",
      "x-default": "/",
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    title: SITE_NAME,
    statusBarStyle: "default",
  },
  openGraph: {
    title: `${SITE_NAME} — ${SITE_TAGLINE}`,
    description: SITE_DESCRIPTION,
    type: "website",
    url: "https://wecolax.com",
    siteName: SITE_NAME,
    locale: "en_US",
    images: [
      {
        url: "/seo/og-image.png",
        width: 1200,
        height: 630,
        alt: `${SITE_NAME} — Content Creator Marketplace — Create collaborate grow`,
      }
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} — ${SITE_TAGLINE}`,
    description: SITE_DESCRIPTION,
    images: ["/seo/og-image.png"],
    site: "@wecolax",
    creator: "@wecolax",
  },
  verification: {
    google: "0f9b468de8585fdd",
  },
  other: {
    "apple-mobile-web-app-title": SITE_NAME,
    "application-name": SITE_NAME,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${syne.variable} ${jakarta.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <ThemeScript />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "@id": "https://wecolax.com/#organization",
              name: SITE_NAME,
              alternateName: [
                "Wecolas", "Wecolaz", "We Colax", "Wecolx", "Weecolax", "Wecola", 
                "Weclax", "Wecollax", "Wacolax", "Vicolax", "Wecolox", "Wecolex", 
                "Wee Colax", "We Kolax", "Wekolax", "Wecolacs", "Wescolax", 
                "Weecolaz", "Wiccolax", "We-Colax", "Wecolaxx", "Wecol", "WeColab"
              ],
              legalName: "WeColax",
              url: "https://wecolax.com",
              logo: {
                "@type": "ImageObject",
                url: "https://wecolax.com/logos/logo-light-v2.png",
                width: 512,
                height: 512,
              },
              description: SITE_DESCRIPTION,
              slogan: SITE_TAGLINE,
              foundingDate: "2024",
              founder: [
                {
                  "@type": "Person",
                  name: "Fuad Zaneen",
                  jobTitle: "Founder & CEO",
                  url: "https://www.linkedin.com/in/fuadzaneen/",
                },
                {
                  "@type": "Person",
                  name: "Mohammed Junaid",
                  jobTitle: "Co-Founder & CTO",
                  url: "https://www.linkedin.com/in/mohammed-junaid-vp/",
                },
                {
                  "@type": "Person",
                  name: "Shaheem Afsal",
                  jobTitle: "Co-Founder & COO",
                  url: "https://www.linkedin.com/in/shaheem-afsal-51a845312/",
                },
              ],
              contactPoint: {
                "@type": "ContactPoint",
                email: "contact@wecolax.com",
                contactType: "customer support",
                availableLanguage: ["English", "Hindi", "Malayalam", "Arabic"],
              },
              sameAs: [
                SOCIAL_LINKS.instagram,
                SOCIAL_LINKS.linkedin,
              ],
              areaServed: [
                { "@type": "Country", name: "India" },
              ],
              knowsAbout: [
                "Content Creation",
                "Videography",
                "Photography",
                "UGC (User Generated Content)",
                "Social Media Reels",
                "Video Editing",
                "Drone Videography",
                "Brand Collaboration",
                "Influencer Marketing",
                "Freelance Content Creator Marketplace",
                "Escrow Payments for Creators",
              ],
            })
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <QueryProvider>
          <SplashCursorWrapper />
          {children}
          <Toaster />
          <Analytics />
          <SpeedInsights />
        </QueryProvider>
      </body>
    </html>
  );
}
