"use client";

import { BadgeCheck, Clock } from "lucide-react";

interface ProfileCompletionCardProps {
  completionPercentage: number;
  missingFields: string[];
  status: string;
}

export function ProfileCompletionCard({
  completionPercentage,
  missingFields,
  status,
}: ProfileCompletionCardProps) {
  const isVerified = status.toLowerCase() === "verified" || status.toLowerCase() === "approved";

  return (
    <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
        <div>
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
            Profile Completion
          </p>
          <p className="font-heading font-700 text-2xl text-foreground mt-0.5">
            {completionPercentage}%
          </p>
        </div>

        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium border ${
            isVerified
              ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
              : "border-border bg-muted/60 text-muted-foreground"
          }`}
        >
          {isVerified ? (
            <BadgeCheck className="w-3.5 h-3.5" />
          ) : (
            <Clock className="w-3.5 h-3.5" />
          )}
          {isVerified ? "Verified Account" : "Pending Verification"}
        </span>
      </div>

      <div className="w-full h-2 rounded-full bg-muted overflow-hidden">
        <div
          className="h-full bg-foreground transition-all duration-500 rounded-full"
          style={{ width: `${completionPercentage}%` }}
        />
      </div>

      {missingFields.length > 0 && (
        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          <span className="text-xs text-muted-foreground mr-1">Missing:</span>
          {missingFields.slice(0, 5).map((field) => (
            <span
              key={field}
              className="text-[11px] rounded-full border border-border bg-background px-2.5 py-0.5 text-muted-foreground"
            >
              {field}
            </span>
          ))}
          {missingFields.length > 5 && (
            <span className="text-[11px] text-muted-foreground">
              +{missingFields.length - 5} more
            </span>
          )}
        </div>
      )}
    </div>
  );
}
