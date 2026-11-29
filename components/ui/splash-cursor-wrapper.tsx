"use client";

import dynamic from "next/dynamic";

const SplashCursor = dynamic(() => import("@/components/ui/splash-cursor"), {
  ssr: false,
});

export function SplashCursorWrapper() {
  return (
    <SplashCursor 
      RAINBOW_MODE={true} 
      SPLAT_RADIUS={0.25} 
      SPLAT_FORCE={5000} 
      DENSITY_DISSIPATION={5.0} 
      VELOCITY_DISSIPATION={3.0} 
    />
  );
}
