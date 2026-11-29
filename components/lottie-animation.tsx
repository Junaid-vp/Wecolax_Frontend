"use client";

import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import { ReactNode } from "react";

export function LottieAnimation({ src, className, children }: { src: string; className?: string; children?: ReactNode }) {
  return (
    <div className={`relative ${className || ""}`}>
      <DotLottieReact src={src} loop autoplay />
      {children}
    </div>
  );
}
