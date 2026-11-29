import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { JoinFlipContainer } from "@/components/forms/join-flip-container";
import { LottieAnimation } from "@/components/lottie-animation";

export const metadata: Metadata = {
  title: "Join as a Business — Hire Vetted Content Creators | WeColax",
  description:
    "Register your business on WeColax and get matched with vetted freelance content creators for reels, UGC, photography, videography, and more. Secure escrow payments ensure you only pay when the work is delivered.",
  alternates: {
    canonical: "/join/business",
  },
  openGraph: {
    title: "Join as a Business — Hire Vetted Content Creators | WeColax",
    description:
      "Register your business on WeColax and get matched with vetted freelance content creators for reels, UGC, photography, videography, and more.",
    url: "https://wecolax.com/join/business",
    type: "website",
    images: [{ url: "/seo/og-image.jpeg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Join as a Business | WeColax",
    description:
      "Register your business on WeColax and get matched with vetted freelance content creators.",
    images: ["/seo/og-image.jpeg"],
  },
};

export default async function BusinessJoinPage({
  searchParams,
}: {
  searchParams: Promise<{ mode?: string }>;
}) {
  const { mode } = await searchParams;
  const defaultMode = mode === "login" ? "login" : "register";

  return (
    <>
      <Navbar simple />
      <main className="flex-1 relative px-5 min-h-[100dvh] bg-muted/10 flex flex-col pt-24 sm:pt-28 pb-12 overflow-x-hidden overflow-y-auto">
        <div className="w-full max-w-7xl mx-auto flex flex-col flex-1">
          {/* Back Button */}
          <div className="mb-1 sm:mb-4">
            <Link 
              href="/" 
              className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors group"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              Back
            </Link>
          </div>
          
          <div className="flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-16 flex-1 py-4">
          {/* Lottie Animation (Left on Desktop, Hidden on Mobile) */}
          <div className="hidden lg:flex flex-1 justify-center items-center w-full max-w-md sm:max-w-lg lg:max-w-xl xl:max-w-2xl pointer-events-none mt-4 lg:mt-0">
            <LottieAnimation src="/lotties/bussines.lottie" className="w-full h-auto scale-110 lg:scale-125 xl:scale-150 2xl:scale-[1.75] drop-shadow-2xl opacity-90 transition-transform duration-500 grayscale contrast-125">
              <div 
                className="absolute top-[75%] left-[24%] bg-background/80 backdrop-blur-sm px-3 py-1 rounded-full border border-border text-[10px] font-medium text-muted-foreground uppercase tracking-wider"
              >
                Creator
              </div>
              <div 
                className="absolute top-[75%] right-[24%] bg-background/80 backdrop-blur-sm px-3 py-1 rounded-full border border-border text-[10px] font-medium text-muted-foreground uppercase tracking-wider"
              >
                Business
              </div>
            </LottieAnimation>
          </div>
          
          {/* Form (Right Side on Desktop, Centered on Mobile) */}
          <div className="w-full lg:w-[600px] flex-shrink-0">
            <JoinFlipContainer defaultType="business" defaultMode={defaultMode} />
          </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
