"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { useCurrentUserQuery } from "@/hooks/use-auth";

export default function DashboardIndexPage() {
  const router = useRouter();
  const { data: user, isLoading } = useCurrentUserQuery();

  useEffect(() => {
    if (isLoading) return;
    if (!user) {
      router.replace("/join/business?mode=login");
      return;
    }
    router.replace(
      user.role === "business" ? "/dashboard/business" : "/dashboard/creator"
    );
  }, [isLoading, router, user]);

  return (
    <div className="min-h-[100dvh] flex flex-col items-center justify-center bg-background px-4">
      <Loader2 className="w-6 h-6 animate-spin text-muted-foreground mb-3" />
      <p className="text-sm text-muted-foreground">Redirecting to your dashboard...</p>
    </div>
  );
}
