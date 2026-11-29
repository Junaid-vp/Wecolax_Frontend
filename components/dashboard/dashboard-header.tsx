"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { LogOut, Loader2 } from "lucide-react";
import { toast } from "sonner";
import type { AuthUser } from "@/lib/api";
import { useLogoutMutation } from "@/hooks/use-auth";
import { Logo } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";

export function DashboardHeader({ user }: { user: AuthUser }) {
  const router = useRouter();
  const logoutMutation = useLogoutMutation();

  const initials = user.name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");

  const handleLogout = async () => {
    try {
      await logoutMutation.mutateAsync();
      toast.success("Signed out.");
      router.replace("/join/business?mode=login");
    } catch {
      toast.error("Could not sign out. Please try again.");
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/60 bg-background/80 backdrop-blur-xl">
      <div className="max-w-6xl mx-auto h-16 px-4 sm:px-6 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <Link
            href="/"
            className="flex items-center gap-2 rounded-xl p-1 hover:bg-muted/50 transition-colors shrink-0"
            aria-label="WeColax home"
          >
            <Logo className="h-8 w-8" />
            <span className="font-heading font-700 text-lg tracking-wide text-foreground">
              WeColax
            </span>
          </Link>
          <span className="inline-flex items-center rounded-full border border-border bg-muted/60 px-2.5 py-0.5 text-[11px] font-medium capitalize text-foreground/80">
            {user.role}
          </span>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="hidden sm:flex items-center gap-2.5 rounded-full border border-border/70 bg-muted/40 pl-1.5 pr-3 py-1">
            <div className="w-7 h-7 rounded-full bg-foreground text-background flex items-center justify-center text-xs font-semibold">
              {initials || "W"}
            </div>
            <span className="text-xs font-medium text-foreground max-w-[140px] truncate">
              {user.name}
            </span>
          </div>

          <ThemeToggle />

          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={() => void handleLogout()}
            disabled={logoutMutation.isPending}
            aria-label="Sign out"
            className="min-w-[44px] min-h-[44px] rounded-full cursor-pointer"
          >
            {logoutMutation.isPending ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <LogOut className="w-4 h-4" />
            )}
          </Button>
        </div>
      </div>
    </header>
  );
}
