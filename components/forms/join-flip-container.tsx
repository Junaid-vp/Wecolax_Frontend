"use client";

import { useEffect, useState } from "react";
import Script from "next/script";
import { BusinessForm } from "@/components/forms/business-form";
import { CreatorForm } from "@/components/forms/creator-form";
import { LoginForm } from "@/components/auth/login-form";
import { useRegistrationStore, type JoinType } from "@/stores/registration-store";

type AuthMode = "register" | "login";

interface JoinFlipContainerProps {
  defaultType: JoinType;
  defaultMode?: AuthMode;
}

export function JoinFlipContainer({
  defaultType,
  defaultMode = "register",
}: JoinFlipContainerProps) {
  const activeJoinType = useRegistrationStore((state) => state.activeJoinType);
  const setActiveJoinType = useRegistrationStore((state) => state.setActiveJoinType);
  const [mode, setMode] = useState<AuthMode>(defaultMode);
  const [roleFlipping, setRoleFlipping] = useState(false);

  useEffect(() => {
    setActiveJoinType(defaultType);
  }, [defaultType, setActiveJoinType]);

  const switchRole = (newType: JoinType) => {
    if (newType === activeJoinType) return;
    setRoleFlipping(true);
    setTimeout(() => {
      setActiveJoinType(newType);
      setRoleFlipping(false);
      const basePath = `/join/${newType}`;
      window.history.pushState(
        null,
        "",
        mode === "login" ? `${basePath}?mode=login` : basePath
      );
    }, 200);
  };

  const switchMode = (nextMode: AuthMode) => {
    if (nextMode === mode) return;
    setMode(nextMode);
    const basePath = `/join/${activeJoinType}`;
    window.history.pushState(
      null,
      "",
      nextMode === "login" ? `${basePath}?mode=login` : basePath
    );
  };

  const isLoginFlipped = mode === "login";

  return (
    <div className="w-full max-w-xl mx-auto flex flex-col items-center">
      <Script
        src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
        strategy="afterInteractive"
      />
      {/* Title */}
      <div className="text-center mb-1 min-h-[3.5rem]">
        <h1 className="font-heading font-700 text-2xl sm:text-3xl tracking-tight mb-1">
          {isLoginFlipped
            ? activeJoinType === "business"
              ? "Login as a Business"
              : "Login as a Creator"
            : activeJoinType === "business"
              ? "Join as a Business"
              : "Join as a Creator"}
        </h1>
        <p className="text-muted-foreground text-sm sm:text-base">
          {isLoginFlipped
            ? "Enter your registered email to receive a 6-digit login code."
            : activeJoinType === "business"
              ? "Tell us what content you need, and we'll connect you with the right creators."
              : "Let us know what you do best, and we'll bring the right businesses to you."}
        </p>
      </div>

      {/* Role Switcher (Business | Creator) */}
      <div className="flex bg-muted/50 p-1 rounded-lg w-full max-w-sm mx-auto mb-2 sm:mb-4 border border-border/50 relative z-10">
        <button
          type="button"
          onClick={() => switchRole("business")}
          className={`flex-1 text-center py-2 text-sm font-medium rounded-md transition-all cursor-pointer ${
            activeJoinType === "business"
              ? "bg-background shadow-sm text-foreground"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          Business
        </button>
        <button
          type="button"
          onClick={() => switchRole("creator")}
          className={`flex-1 text-center py-2 text-sm font-medium rounded-md transition-all cursor-pointer ${
            activeJoinType === "creator"
              ? "bg-background shadow-sm text-foreground"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          Creator
        </button>
      </div>

      {/* 3D Flip Container: Front = Registration, Back = Role Login */}
      <div className="relative w-full" style={{ perspective: "1500px" }}>
        <div
          className="grid w-full transition-transform duration-700 ease-in-out"
          style={{
            transformStyle: "preserve-3d",
            transform: isLoginFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
          }}
        >
          {/* Front (Registration: Business / Creator) */}
          <div
            className="col-start-1 row-start-1 w-full p-4 sm:p-5 rounded-2xl border border-border bg-background shadow-sm"
            style={{ backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" }}
          >
            <div
              className={`transition-all duration-200 ${
                roleFlipping ? "opacity-0 scale-[0.98]" : "opacity-100 scale-100"
              }`}
            >
              {activeJoinType === "business" ? (
                <BusinessForm onSwitchToLogin={() => switchMode("login")} />
              ) : (
                <CreatorForm onSwitchToLogin={() => switchMode("login")} />
              )}
            </div>
          </div>

          {/* Back (Role-specific Login) */}
          <div
            className="col-start-1 row-start-1 w-full p-4 sm:p-6 rounded-2xl border border-border bg-background shadow-sm self-start"
            style={{
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
              transform: "rotateY(180deg)",
            }}
          >
            <div
              className={`transition-all duration-200 ${
                roleFlipping ? "opacity-0 scale-[0.98]" : "opacity-100 scale-100"
              }`}
            >
              <LoginForm
                embedded
                role={activeJoinType}
                onSwitchToRegister={() => switchMode("register")}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
