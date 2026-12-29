"use client";

import { BadgeCheck } from "lucide-react";

interface VerifiedBadgeProps {
  size?: "sm" | "md";
  label?: string;
}

export function VerifiedBadge({
  size = "sm",
  label = "Verified by WeColax",
}: VerifiedBadgeProps) {
  const iconCls = size === "md" ? "w-4 h-4" : "w-3.5 h-3.5";
  return (
    <span
      title={label}
      aria-label={label}
      className="inline-flex items-center gap-0.5 text-sky-600 dark:text-sky-400 shrink-0"
    >
      <BadgeCheck className={iconCls} />
    </span>
  );
}
