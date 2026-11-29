"use client";

import { useState } from "react";
import { BusinessForm } from "@/components/forms/business-form";
import { CreatorForm } from "@/components/forms/creator-form";

export function JoinFlipContainer({ defaultType }: { defaultType: "business" | "creator" }) {
  const [type, setType] = useState<"business" | "creator">(defaultType);
  const [isFlipped, setIsFlipped] = useState(defaultType === "creator");

  const toggle = (newType: "business" | "creator") => {
    if (newType === type) return;
    setType(newType);
    setIsFlipped(newType === "creator");
    window.history.pushState(null, "", `/join/${newType}`);
  };

  return (
    <div className="w-full max-w-xl mx-auto flex flex-col items-center">
      {/* Title */}
      <div className="text-center mb-1 min-h-[3.5rem]">
        <h1 className="font-heading font-700 text-2xl sm:text-3xl tracking-tight mb-1">
          {type === "business" ? "Join as a Business" : "Join as a Creator"}
        </h1>
        <p className="text-muted-foreground text-sm sm:text-base">
          {type === "business"
            ? "Tell us what content you need, and we'll connect you with the right creators."
            : "Let us know what you do best, and we'll bring the right businesses to you."}
        </p>
      </div>

      {/* Switcher */}
      <div className="flex bg-muted/50 p-1 rounded-lg w-full max-w-sm mx-auto mb-2 sm:mb-4 border border-border/50 relative z-10">
        <button
          onClick={() => toggle("business")}
          className={`flex-1 text-center py-2 text-sm font-medium rounded-md transition-all ${
            type === "business" ? "bg-background shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground"
          }`}
        >
          Business
        </button>
        <button
          onClick={() => toggle("creator")}
          className={`flex-1 text-center py-2 text-sm font-medium rounded-md transition-all ${
            type === "creator" ? "bg-background shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground"
          }`}
        >
          Creator
        </button>
      </div>

      {/* 3D Flip Container */}
      <div className="relative w-full" style={{ perspective: "1500px" }}>
        <div
          className="grid w-full transition-transform duration-700 ease-in-out"
          style={{
            transformStyle: "preserve-3d",
            transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
          }}
        >
          {/* Front (Business) */}
          <div
            className="col-start-1 row-start-1 w-full p-4 sm:p-5 rounded-2xl border border-border bg-background shadow-sm"
            style={{ backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" }}
          >
            <BusinessForm />
          </div>

          {/* Back (Creator) */}
          <div
            className="col-start-1 row-start-1 w-full p-4 sm:p-5 rounded-2xl border border-border bg-background shadow-sm"
            style={{
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
              transform: "rotateY(180deg)",
            }}
          >
            <CreatorForm />
          </div>
        </div>
      </div>
    </div>
  );
}
