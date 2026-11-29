"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { ScrollReveal } from "@/components/scroll-reveal";
import { ShieldCheck, BadgeCheck, BarChart3, Zap, Sparkles, ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { IntroVideo } from "@/components/sections/intro-video";

const steps = [
  {
    number: 1,
    title: "Brand",
    subtitle: "Posts a project",
    description: "Share what you need and set your budget.",
    image: "/steps/step1-brand.jpg",
  },
  {
    number: 2,
    title: "Creator",
    subtitle: "Accepts the project",
    description: "A vetted creator accepts and starts working.",
    image: "/steps/step2-creator.jpg",
  },
  {
    number: 3,
    title: "WeColax Escrow",
    subtitle: "₹2,500",
    description: "Payment held securely in escrow",
    image: "/steps/step3-escrow.jpg",
    isCenter: true,
  },
  {
    number: 4,
    title: "Work Delivered",
    subtitle: "You review & approve",
    description: "Creator delivers the work as agreed. You approve it.",
    image: "/steps/step4-delivered.jpg",
  },
  {
    number: 5,
    title: "Payment Released",
    subtitle: "Creator gets paid",
    description: "Payment is released instantly to the creator.",
    image: "/steps/step5-payment.jpg",
  },
];

const features = [
  {
    icon: <ShieldCheck className="w-4 h-4" />,
    title: "Secure Escrow",
    description: "Your money is protected until the work is done.",
  },
  {
    icon: <BadgeCheck className="w-4 h-4" />,
    title: "Vetted Creators",
    description: "We verify skills, experience and past work.",
  },
  {
    icon: <BarChart3 className="w-4 h-4" />,
    title: "Performance Based",
    description: "Pay only when the agreed result is achieved.",
  },
  {
    icon: <Zap className="w-4 h-4" />,
    title: "Instant Payouts",
    description: "Creators get paid instantly after approval.",
  },
];

function StepCard({ step }: { step: typeof steps[0] }) {
  return (
    <div
      className={`w-full rounded-2xl border border-border p-5 flex flex-col items-center text-center shadow-md ${
        step.isCenter
          ? "bg-foreground text-background border-foreground shadow-lg"
          : "bg-background"
      }`}
    >
      <div className={`relative w-full aspect-square max-w-[140px] mb-4 rounded-xl overflow-hidden ${
        step.isCenter 
          ? "dark:invert-0 invert mix-blend-screen dark:mix-blend-multiply" 
          : "dark:invert mix-blend-multiply dark:mix-blend-screen"
      }`}>
        <Image src={step.image} alt={step.title} fill className="object-contain p-2" sizes="140px" />
      </div>
      {step.isCenter ? (
        <>
          <p className="text-[10px] font-extrabold tracking-widest uppercase mb-1 opacity-90">WeColax Escrow</p>
          <p className="font-heading font-800 text-3xl mb-1">₹2,500</p>
          <p className="text-xs font-medium opacity-90 leading-tight">Payment held securely in escrow</p>
        </>
      ) : (
        <>
          <h3 className="font-heading font-800 text-base mb-1">{step.title}</h3>
          <p className="text-sm font-bold text-foreground mb-1">{step.subtitle}</p>
          <p className="text-xs font-bold text-foreground/90 leading-snug">{step.description}</p>
        </>
      )}
    </div>
  );
}

export function HeroSection() {
  const [activeStep, setActiveStep] = useState(0);
  const [stepsComplete, setStepsComplete] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);
  const lastScrollTime = useRef(0);

  // Detect mobile
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 1024);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  // Lock body scroll on mobile until steps complete
  useEffect(() => {
    if (!isMobile) return;

    if (!stepsComplete) {
      document.body.style.overflow = "hidden";
      document.body.style.position = "fixed";
      document.body.style.width = "100%";
      document.body.style.top = "0";
    } else {
      document.body.style.overflow = "";
      document.body.style.position = "";
      document.body.style.width = "";
      document.body.style.top = "";
    }

    return () => {
      document.body.style.overflow = "";
      document.body.style.position = "";
      document.body.style.width = "";
      document.body.style.top = "";
    };
  }, [stepsComplete, isMobile]);

  // Listen for navbar clicks to unlock the scroll early
  useEffect(() => {
    const handleUnlock = () => {
      setStepsComplete(true);
      setActiveStep(4);
    };
    window.addEventListener("unlock-scroll", handleUnlock);
    return () => window.removeEventListener("unlock-scroll", handleUnlock);
  }, []);

  // Reset steps when user scrolls back to the very top
  useEffect(() => {
    if (!isMobile || !stepsComplete) return;
    
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const isScrollingUp = currentScrollY < lastScrollY;
      
      // Only lock if they are scrolling UP and hit the very top of the page
      if (isScrollingUp && currentScrollY <= 10) {
        setStepsComplete(false);
      }
      
      lastScrollY = currentScrollY;
    };
    
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isMobile, stepsComplete]);

  // Handle scroll/touch to cycle steps
  const handleStep = useCallback((direction: "up" | "down") => {
    const now = Date.now();
    if (now - lastScrollTime.current < 400) return; // debounce
    lastScrollTime.current = now;

    if (direction === "down") {
      if (activeStep < 4) {
        setActiveStep((prev) => prev + 1);
      } else {
        setStepsComplete(true);
      }
    } else {
      if (stepsComplete) {
        setStepsComplete(false);
        setActiveStep(4);
      } else if (activeStep > 0) {
        setActiveStep((prev) => prev - 1);
      }
    }
  }, [activeStep, stepsComplete]);

  // Wheel & Touch listener (handles scrolling and swiping only when hero is active)
  useEffect(() => {
    // If on desktop or hero is already completed, do NOT attach any scroll blockers!
    // This allows native, buttery smooth scrolling on the rest of the page.
    if (!isMobile || stepsComplete) return;

    const element = heroRef.current;
    if (!element) return;

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      handleStep(e.deltaY > 0 ? "down" : "up");
    };

    let touchStartY = 0;
    const onTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0].clientY;
    };
    
    const onTouchMove = (e: TouchEvent) => {
      e.preventDefault(); // Stop rubber banding ONLY while locked in the hero
    };
    
    const onTouchEnd = (e: TouchEvent) => {
      const deltaY = touchStartY - e.changedTouches[0].clientY;
      if (Math.abs(deltaY) > 30) {
        handleStep(deltaY > 0 ? "down" : "up");
      }
    };

    // Attach to the hero container, NOT the window, to prevent global scroll lag
    element.addEventListener("wheel", onWheel, { passive: false });
    element.addEventListener("touchstart", onTouchStart, { passive: false });
    element.addEventListener("touchmove", onTouchMove, { passive: false });
    element.addEventListener("touchend", onTouchEnd, { passive: false });

    return () => {
      element.removeEventListener("wheel", onWheel);
      element.removeEventListener("touchstart", onTouchStart);
      element.removeEventListener("touchmove", onTouchMove);
      element.removeEventListener("touchend", onTouchEnd);
    };
  }, [isMobile, stepsComplete, handleStep]);

  return (
    <>
      {/* ============ MOBILE HERO ============ */}
      <div ref={heroRef} className="block lg:hidden w-full bg-background">
        {/* Full-screen layout: Fixed during steps, relative after to allow scrolling past */}
        <div className={`w-full h-[100svh] flex flex-col pt-24 pb-5 px-5 bg-background z-30 ${!stepsComplete ? "fixed inset-0" : "relative"}`}
        >
          {/* Top: Centered heading, subtitle, buttons */}
          <div className="flex flex-col items-center justify-center text-center flex-1">
            <div className="flex justify-center mb-3">
              <Badge
                variant="outline"
                className="px-2.5 py-1 text-[9px] font-medium tracking-wide border-border flex items-center justify-center gap-1 max-w-fit leading-tight"
              >
                <Sparkles className="w-2.5 h-2.5" /> Onboarding our first community
              </Badge>
            </div>
            <h1 className="font-heading font-800 text-3xl tracking-tight mb-2 text-foreground">
              Create collaborate grow
            </h1>
            <p className="text-xs text-foreground/90 max-w-[280px] mx-auto mb-5 leading-relaxed">
              WeColax connects brands with vetted creators. We secure the budget and release payment only when the work is done.
            </p>
            <div className="flex flex-col gap-2.5 max-w-[240px] w-full mx-auto">
              <Link
                href="/join/business"
                className={buttonVariants({
                  size: "default",
                  className: "w-full text-xs px-4 py-3.5 rounded-full font-semibold cursor-pointer gap-2 h-10"
                })}
              >
                I&apos;m a Brand <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/join/creator"
                className={buttonVariants({
                  size: "default",
                  variant: "outline",
                  className: "w-full text-xs px-4 py-3.5 rounded-full font-semibold cursor-pointer h-10"
                })}
              >
                I&apos;m a Creator
              </Link>
            </div>
          </div>

          {/* Bottom: Step Card pinned to bottom */}
          <div className="flex flex-col items-center w-full pb-4">
            {/* Progress Bar & Dots */}
            <div className="relative w-full max-w-[200px] mb-5 mt-2 justify-center mx-auto">
              {/* Background track */}
              <div className="absolute top-1/2 left-0 w-full h-[3px] bg-border/60 -translate-y-1/2 rounded-full" />
              
              {/* Active track */}
              <div 
                className="absolute top-1/2 left-0 h-[3px] bg-foreground -translate-y-1/2 rounded-full transition-all duration-500 ease-in-out" 
                style={{ width: `${activeStep * 25}%` }} 
              />
              
              {/* Dots */}
              <div className="relative flex justify-between w-full z-10">
                {steps.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setActiveStep(idx);
                      lastScrollTime.current = Date.now(); // Prevent stray scroll events from overriding the click
                    }}
                    className={`w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-extrabold transition-all duration-300 border cursor-pointer hover:scale-110 ${
                      idx === activeStep
                        ? "bg-foreground text-background border-foreground scale-110 shadow-md ring-2 ring-foreground/20"
                        : idx < activeStep
                          ? "bg-foreground text-background border-foreground hover:bg-foreground/80"
                          : "bg-background text-muted-foreground border-border hover:border-foreground/50"
                    }`}
                  >
                    {idx + 1}
                  </button>
                ))}
              </div>
            </div>

            {/* Card with CSS transition */}
            <div className="w-full max-w-[320px] relative overflow-hidden" style={{ minHeight: 280 }}>
              {steps.map((step, idx) => (
                <div
                  key={idx}
                  className="absolute inset-x-0 top-0 transition-all duration-300 ease-in-out"
                  style={{
                    opacity: idx === activeStep ? 1 : 0,
                    transform: idx === activeStep
                      ? "translateY(0)"
                      : idx < activeStep
                        ? "translateY(-20px)"
                        : "translateY(20px)",
                    pointerEvents: idx === activeStep ? "auto" : "none",
                  }}
                >
                  <StepCard step={step} />
                </div>
              ))}
            </div>

            {/* Scroll hint */}
            <div className="mt-3 flex flex-col items-center gap-0.5 text-foreground/60 animate-bounce">
              <p className="text-[8px] font-medium">Swipe to see next step</p>
              <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
                <path d="M1 1L6 6L11 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* ============ DESKTOP HERO ============ */}
      <section className="hidden lg:flex relative min-h-screen flex-col items-center justify-start px-5 pt-28 pb-4">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.03)_1px,transparent_1px)] dark:bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:60px_60px]" />
          <div className="absolute inset-0 bg-gradient-to-b from-background via-background/80 to-background" />
        </div>

        <div className="relative max-w-6xl mx-auto w-full">
          <ScrollReveal variant="up">
            <div className="flex justify-center mb-3">
              <Badge
                variant="outline"
                className="px-3 py-1.5 text-[10px] font-medium tracking-wide border-border flex items-center justify-center gap-1.5 max-w-fit leading-tight"
              >
                <Sparkles className="w-3 h-3" /> We&apos;re currently onboarding our first community before launch.
              </Badge>
            </div>
          </ScrollReveal>

          <ScrollReveal variant="up" delay={100}>
            <h1 className="font-heading font-800 text-3xl sm:text-4xl md:text-5xl tracking-tight text-center mb-2 text-foreground">
              Create collaborate grow
            </h1>
          </ScrollReveal>

          <ScrollReveal variant="up" delay={200}>
            <p className="text-sm text-foreground/90 text-center max-w-lg mx-auto mb-4 leading-relaxed">
              WeColax connects brands with vetted creators. We secure the budget and release payment only when the work is done.
            </p>
          </ScrollReveal>

          <ScrollReveal variant="up" delay={300}>
            <div className="relative mb-3">
              <div className="grid grid-cols-5 gap-3 sm:gap-4 items-start relative">
                {steps.map((step, i) => (
                  <div key={step.number} className="flex flex-col items-center relative w-full">
                    {i < steps.length - 1 && (
                      <div className="absolute top-[60%] -right-2.5 -translate-y-1/2 z-20 text-muted-foreground/60">
                        <ArrowRight className="w-4 h-4" />
                      </div>
                    )}
                    <div className="w-6 h-6 rounded-full bg-foreground text-background flex items-center justify-center text-[11px] font-bold mb-1.5 z-10 shadow-sm border border-border">
                      {step.number}
                    </div>
                    <div className={`w-full rounded-xl border border-border p-3 sm:p-4 flex flex-col items-center text-center transition-all duration-300 hover:border-foreground/20 shadow-sm ${
                      step.isCenter ? "bg-foreground text-background border-foreground shadow-lg" : "bg-background"
                    }`}>
                      <div className={`relative w-full aspect-square max-w-[80px] mb-2 rounded-lg overflow-hidden ${
                        step.isCenter 
                          ? "dark:invert-0 invert mix-blend-screen dark:mix-blend-multiply" 
                          : "dark:invert mix-blend-multiply dark:mix-blend-screen"
                      }`}>
                        <Image src={step.image} alt={step.title} fill className="object-contain p-1" sizes="80px" />
                      </div>
                      {step.isCenter ? (
                        <>
                          <p className="text-[10px] font-extrabold tracking-widest uppercase mb-1 opacity-90">WeColax Escrow</p>
                          <p className="font-heading font-800 text-2xl mb-1">₹2,500</p>
                          <p className="text-xs font-semibold opacity-90 leading-tight">Payment held securely in escrow</p>
                        </>
                      ) : (
                        <>
                          <h3 className="font-heading font-800 text-sm mb-1">{step.title}</h3>
                          <p className="text-xs font-bold text-foreground mb-1">{step.subtitle}</p>
                          <p className={`text-[11px] font-bold leading-tight ${step.isCenter ? "opacity-90" : "text-foreground/90"}`}>{step.description}</p>
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal variant="up" delay={400}>
            <div className="flex justify-center mb-3">
              <div className="flex flex-col items-center gap-0.5">
                <div className="w-px h-3 border-l-2 border-dashed border-border" />
                <svg width="10" height="6" viewBox="0 0 12 8" fill="none" className="text-border">
                  <path d="M1 1L6 6L11 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal variant="up" delay={500}>
            <div className="grid grid-cols-4 gap-3 sm:gap-4 mb-4">
              {features.map((feature) => (
                <div key={feature.title} className="flex items-start gap-3 p-3 sm:p-4 rounded-xl border border-border bg-muted/30 hover:bg-muted/50 transition-colors">
                  <div className="flex-shrink-0 w-8 h-8 rounded-md bg-muted/50 border border-border flex items-center justify-center text-foreground">
                    {feature.icon}
                  </div>
                  <div>
                    <h4 className="font-heading font-700 text-sm mb-1">{feature.title}</h4>
                    <p className="text-xs font-bold text-muted-foreground leading-tight">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal variant="up" delay={600}>
            <div className="flex flex-row gap-3 justify-center items-center">
              <Link
                href="/join/business"
                className={buttonVariants({
                  size: "default",
                  className: "w-auto text-sm px-6 py-5 rounded-full font-semibold cursor-pointer hover:scale-[1.02] active:scale-[0.98] transition-transform duration-200 gap-2"
                })}
              >
                I&apos;m a Brand <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/join/creator"
                className={buttonVariants({
                  size: "default",
                  variant: "outline",
                  className: "w-auto text-sm px-6 py-5 rounded-full font-semibold cursor-pointer hover:scale-[1.02] active:scale-[0.98] transition-transform duration-200"
                })}
              >
                I&apos;m a Creator
              </Link>
            </div>
          </ScrollReveal>

        </div>
      </section>

      {/* Intro Video - Rendered below both mobile and desktop hero layouts */}
      <div className="w-full relative py-6">
        <IntroVideo />
      </div>
    </>
  );
}
