"use client";

import { useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import type { UserRole } from "@/lib/api";
import { useCurrentUserQuery } from "@/hooks/use-auth";
import { useRealtimeChatSync } from "@/hooks/use-chat";
import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { CurvedDock } from "@/components/dashboard/curved-dock";

interface DashboardShellProps {
  expectedRole: UserRole;
  children: ReactNode;
}

export function DashboardShell({ expectedRole, children }: DashboardShellProps) {
  const router = useRouter();
  const { data: user, isLoading } = useCurrentUserQuery();
  const isAuthorized = Boolean(user && user.role === expectedRole);

  useRealtimeChatSync(isAuthorized);

  useEffect(() => {
    if (isLoading) return;
    if (!user) {
      router.replace("/join/business?mode=login");
      return;
    }
    if (user.role !== expectedRole) {
      router.replace(
        user.role === "business" ? "/dashboard/business" : "/dashboard/creator"
      );
    }
  }, [expectedRole, isLoading, router, user]);

  if (isLoading || !user || user.role !== expectedRole) {
    return (
      <div className="min-h-[100dvh] flex flex-col items-center justify-center bg-background px-4">
        <Loader2 className="w-6 h-6 animate-spin text-muted-foreground mb-3" />
        <p className="text-sm text-muted-foreground">Loading workspace...</p>
      </div>
    );
  }

  return (
    <div className="min-h-[100dvh] flex flex-col bg-muted/15 overflow-x-hidden">
      <DashboardHeader user={user} />

      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 pt-6 sm:pt-8 pb-28 md:pb-32">
        {children}
      </main>

      <CurvedDock role={user.role} />
    </div>
  );
}
