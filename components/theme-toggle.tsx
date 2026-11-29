/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import { useEffect, useState } from "react";
import { Switch } from "@/components/ui/switch";

export function ThemeToggle() {
  const [dark, setDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setDark(document.documentElement.classList.contains("dark"));

    const handleThemeChange = () => {
      setDark(document.documentElement.classList.contains("dark"));
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore if user is typing in an input, textarea, or contenteditable
      if (
        e.key && typeof e.key === "string" && e.key.toLowerCase() === "t" &&
        !["INPUT", "TEXTAREA"].includes((e.target as HTMLElement).tagName) &&
        !(e.target as HTMLElement).isContentEditable
      ) {
        const isDark = document.documentElement.classList.contains("dark");
        const next = !isDark;
        document.documentElement.classList.toggle("dark", next);
        localStorage.setItem("theme", next ? "dark" : "light");
        window.dispatchEvent(new Event("theme-changed"));
      }
    };

    window.addEventListener("theme-changed", handleThemeChange);

    // Only attach keyboard listener once to avoid multi-triggering
    const win = window as Window & { __themeShortcutAttached?: boolean };
    if (!win.__themeShortcutAttached) {
      window.addEventListener("keydown", handleKeyDown);
      win.__themeShortcutAttached = true;
    }

    return () => {
      window.removeEventListener("theme-changed", handleThemeChange);
    };
  }, []);

  const toggle = (checked: boolean) => {
    setDark(checked);
    document.documentElement.classList.toggle("dark", checked);
    localStorage.setItem("theme", checked ? "dark" : "light");
    window.dispatchEvent(new Event("theme-changed"));
  };

  if (!mounted) {
    return (
      <div className="flex flex-col items-center gap-1">
        <div className="w-[36px] h-[20px] rounded-full bg-border" />
        <span className="text-[10px] font-medium text-muted-foreground uppercase tracking-wide">Theme</span>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-1">
      <Switch
        checked={dark}
        onCheckedChange={toggle}
        aria-label="Toggle dark mode"
      />
      <span className="text-[10px] font-medium text-muted-foreground uppercase tracking-wide">Theme</span>
    </div>
  );
}
