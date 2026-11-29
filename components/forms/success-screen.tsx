"use client";

import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { SITE_NAME } from "@/lib/constants";
import { CheckCircle2, MessageCircle } from "lucide-react";
import Link from "next/link";


const TwitterIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>
);

const InstagramIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
);

import confetti from "canvas-confetti";

interface SuccessScreenProps {
  type: "business" | "creator";
  onReset: () => void;
  onRegisterAgain?: () => void;
}

export function SuccessScreen({ type, onReset, onRegisterAgain }: SuccessScreenProps) {
  const [countdown, setCountdown] = useState(15);

  useEffect(() => {
    // Proper realistic center blast
    const count = 300;
    const heartShape = confetti.shapeFromPath({
      path: 'M16.7 2.75A5.5 5.5 0 0 0 12 5.25a5.5 5.5 0 0 0-4.7-2.5c-3.1 0-5.3 2.6-5.3 5.7 0 3.7 3.3 6 8.3 10.3 5.1-4.3 8.4-6.6 8.4-10.3 0-3.1-2.2-5.7-5.3-5.7z'
    });

    const defaults = {
      origin: { y: 0.5, x: 0.5 },
      zIndex: 100,
      shapes: ['square', 'circle', heartShape] as any,
      // Vibrant colors + brand blue + white
      colors: ['#2563eb', '#ec4899', '#eab308', '#10b981', '#a855f7', '#ffffff']
    };

    function fire(particleRatio: number, opts: any) {
      confetti({
        ...defaults,
        ...opts,
        particleCount: Math.floor(count * particleRatio)
      });
    }

    fire(0.25, { spread: 26, startVelocity: 55 });
    fire(0.2, { spread: 60 });
    fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 });
    fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
    fire(0.1, { spread: 120, startVelocity: 45 });
  }, []);

  useEffect(() => {
    if (!onRegisterAgain) return;
    
    if (countdown <= 0) {
      onRegisterAgain();
      return;
    }
    const timer = setInterval(() => {
      setCountdown((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [countdown, onRegisterAgain]);

  const heading =
    type === "business"
      ? "You're on the early-access list!"
      : "You're in the creator community!";

  const message =
    type === "business"
      ? `Thanks for joining ${SITE_NAME}'s early business community. We'll contact you when we're ready for our first businesses.`
      : `Thanks for joining ${SITE_NAME}'s creator community. We'll contact you when we're ready for launch.`;

  const otpNote = "Once the app launches, you'll be able to instantly log in by receiving a one-time password (OTP) sent to your registered email address.";

  return (
    <div className="text-center py-6 px-4 animate-in fade-in duration-500 flex flex-col items-center">
      <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mb-3">
        <CheckCircle2 className="w-5 h-5 text-primary" />
      </div>
      
      <h3 className="font-heading font-600 text-lg tracking-tight mb-1">
        {heading}
      </h3>
      
      <p className="text-muted-foreground text-xs max-w-[320px] mx-auto mb-4 leading-relaxed">
        {message}
      </p>

      {onRegisterAgain && (
        <p className="text-[11px] text-muted-foreground mb-4 font-mono font-medium animate-pulse">
          Resetting form in {countdown}s...
        </p>
      )}

      {/* Growth Loop: Share Buttons */}
      <div className="mb-6 w-full">
        <p className="text-[10px] text-muted-foreground font-medium mb-2 uppercase tracking-wider">Invite a friend</p>
        <div className="flex flex-row flex-wrap items-center justify-center gap-2">
          <Link
            href={`https://twitter.com/intent/tweet?text=${encodeURIComponent("I just joined the waitlist for " + SITE_NAME + "! If you're a creator or a brand, you need to check this out. \n\n👉 https://wecolax.com")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 bg-black text-white hover:bg-black/80 dark:bg-white dark:text-black dark:hover:bg-white/80 h-8 px-2.5 rounded-md font-medium text-[11px] transition-colors"
          >
            <TwitterIcon className="w-3 h-3" /> X
          </Link>
          <Link
            href={`https://wa.me/?text=${encodeURIComponent("I just joined the waitlist for " + SITE_NAME + "! If you're a creator or a brand, you need to check this out: https://wecolax.com")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 bg-[#25D366] text-white hover:bg-[#25D366]/90 h-8 px-2.5 rounded-md font-medium text-[11px] transition-colors"
          >
            <MessageCircle className="w-3 h-3" /> WhatsApp
          </Link>
          <button
            onClick={async () => {
              const text = `I just joined the waitlist for ${SITE_NAME}! If you're a creator or a brand, you need to check this out. \n\n👉 https://wecolax.com`;
              try {
                await navigator.clipboard.writeText(text);
                alert("Caption and link copied to clipboard! Paste it in your Instagram story or post.");
                window.open("https://instagram.com", "_blank");
              } catch (e) {
                window.open("https://instagram.com", "_blank");
              }
            }}
            className="flex items-center justify-center gap-1.5 bg-gradient-to-tr from-[#fd5949] to-[#d6249f] text-white hover:opacity-90 h-8 px-2.5 rounded-md font-medium text-[11px] transition-opacity cursor-pointer"
          >
            <InstagramIcon className="w-3 h-3" /> Insta
          </button>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row w-full max-w-[280px] sm:max-w-[320px] mx-auto gap-2">
        {onRegisterAgain && (
          <Button
            onClick={onRegisterAgain}
            size="sm"
            className="w-full flex-1 cursor-pointer h-8 text-xs"
          >
            Register Another
          </Button>
        )}
        <Button
          variant="outline"
          size="sm"
          onClick={onReset}
          className="w-full flex-1 cursor-pointer text-muted-foreground h-8 text-xs"
        >
          Back to home
        </Button>
      </div>
    </div>
  );
}
