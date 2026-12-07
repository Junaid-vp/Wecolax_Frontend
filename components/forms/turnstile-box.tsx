"use client";

import { useState } from "react";
import { Turnstile } from "@marsidev/react-turnstile";
import { Loader2 } from "lucide-react";

interface TurnstileBoxProps {
  onVerify: (token: string | null) => void;
}

export function TurnstileBox({ onVerify }: TurnstileBoxProps) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="relative flex justify-center items-center min-h-[66px] mt-6">
      {!loaded && (
        <div className="absolute inset-0 flex items-center justify-center gap-2 rounded-lg border border-border/60 bg-muted/40 px-4 text-xs text-muted-foreground max-w-[300px] mx-auto">
          <Loader2 className="w-3.5 h-3.5 animate-spin" />
          <span>Loading security check...</span>
        </div>
      )}

      <Turnstile
        siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY!}
        onWidgetLoad={() => setLoaded(true)}
        onSuccess={(token) => {
          setLoaded(true);
          onVerify(token);
        }}
        onExpire={() => onVerify(null)}
        onError={() => setLoaded(true)}
        options={{ appearance: "always" }}
      />
    </div>
  );
}
