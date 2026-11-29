"use client";

import { useEffect, useState } from "react";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";

export function InstallButton() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [isInstallable, setIsInstallable] = useState(false);

  useEffect(() => {
    // If already installed (saved in storage) or running as PWA, don't show
    if (
      localStorage.getItem("pwaInstalled") === "1" ||
      window.matchMedia("(display-mode: standalone)").matches
    ) {
      return;
    }

    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setIsInstallable(true);
    };

    const handleAppInstalled = () => {
      setIsInstallable(false);
      localStorage.setItem("pwaInstalled", "1");
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    window.addEventListener("appinstalled", handleAppInstalled);

    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
      window.removeEventListener("appinstalled", handleAppInstalled);
    };
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    
    setDeferredPrompt(null);
    if (outcome === 'accepted') {
      setIsInstallable(false);
      localStorage.setItem("pwaInstalled", "1");
    }
  };

  if (!isInstallable) {
    return null; 
  }

  return (
    <Button 
      variant="outline" 
      size="sm" 
      onClick={handleInstallClick}
      className="flex gap-1.5 w-full md:w-auto justify-start md:justify-center items-center font-medium cursor-pointer h-7 px-3 text-[11px] rounded-full border-border/60 hover:bg-muted/50"
      title="Install App"
    >
      <Download className="w-3 h-3" />
      Install App
    </Button>
  );
}

