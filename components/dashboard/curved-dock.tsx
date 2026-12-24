"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { UserRole } from "@/lib/api";
import { useAuthStore } from "@/stores/auth-store";
import { useConversationsQuery } from "@/hooks/use-chat";
import { useMyWorkInvitesQuery } from "@/hooks/use-reviews";
import { DOCK_TABS_BY_ROLE } from "@/components/dashboard/dock-config";
import { cn } from "@/lib/utils";

export function CurvedDock({ role }: { role: UserRole }) {
  const activeDockTab = useAuthStore((state) => state.activeDockTab);
  const setActiveDockTab = useAuthStore((state) => state.setActiveDockTab);
  const prefersReducedMotion = useReducedMotion();
  const { data: conversations = [] } = useConversationsQuery(true);
  const { data: myInvites = [] } = useMyWorkInvitesQuery(role === "creator");
  const totalUnreadOrPending =
    conversations.reduce(
      (sum, c) =>
        sum + c.unreadCount + (role === "business" && c.status === "PENDING" ? 1 : 0),
      0
    ) + (role === "creator" ? myInvites.length : 0);

  const tabs = DOCK_TABS_BY_ROLE[role];
  const resolvedActive = tabs.some((t) => t.id === activeDockTab)
    ? activeDockTab
    : tabs[0].id;

  return (
    <div
      className="fixed bottom-0 inset-x-0 z-50 flex justify-center pointer-events-none px-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] md:pb-5"
    >
      <nav
        aria-label="Dashboard navigation"
        className={cn(
          "pointer-events-auto relative flex items-center justify-between md:justify-center gap-1 md:gap-2",
          "w-full max-w-[420px] md:w-auto md:max-w-none",
          "px-2.5 py-2 md:px-4 md:py-2.5",
          "rounded-[28px] md:rounded-[32px]",
          "border border-black/15 dark:border-white/15",
          "bg-background/80 dark:bg-card/80 backdrop-blur-2xl",
          "shadow-[0_14px_40px_-10px_rgba(0,0,0,0.28)] dark:shadow-[0_18px_45px_-10px_rgba(0,0,0,0.7)]"
        )}
      >
        {/* Subtle curved top glass highlight */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-foreground/25 to-transparent"
        />

        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = resolvedActive === tab.id;

          return (
            <motion.button
              key={tab.id}
              type="button"
              onClick={() => setActiveDockTab(tab.id)}
              aria-label={tab.label}
              aria-current={isActive ? "page" : undefined}
              whileHover={
                prefersReducedMotion
                  ? undefined
                  : { y: -5, scale: 1.12 }
              }
              whileTap={
                prefersReducedMotion ? undefined : { scale: 0.94 }
              }
              transition={{ type: "spring", stiffness: 420, damping: 26 }}
              className={cn(
                "group relative flex-1 md:flex-initial flex flex-col items-center justify-center",
                "min-w-[44px] min-h-[48px] md:w-14 md:h-14",
                "rounded-2xl transition-colors cursor-pointer",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                isActive
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {isActive && (
                <motion.span
                  layoutId="curved-dock-pill"
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : { type: "spring", stiffness: 420, damping: 32 }
                  }
                  className="absolute inset-0.5 rounded-[18px] bg-foreground/10 dark:bg-white/12 border border-foreground/10 dark:border-white/10"
                />
              )}

              {/* Desktop floating label on hover */}
              <span
                className={cn(
                  "hidden md:block pointer-events-none absolute -top-9 px-2.5 py-1 rounded-full text-[11px] font-medium whitespace-nowrap",
                  "bg-foreground text-background shadow-md opacity-0 translate-y-1 transition-all duration-150",
                  "group-hover:opacity-100 group-hover:translate-y-0"
                )}
              >
                {tab.label}
              </span>

              <Icon
                className={cn(
                  "relative z-10 w-5 h-5 transition-transform",
                  isActive && "stroke-[2.25]"
                )}
              />

              {tab.id === "messages" && totalUnreadOrPending > 0 && (
                <span className="absolute top-1.5 right-2 z-20 min-w-[16px] h-4 px-1 rounded-full bg-foreground text-background text-[10px] font-bold flex items-center justify-center">
                  {totalUnreadOrPending > 9 ? "9+" : totalUnreadOrPending}
                </span>
              )}

              {/* Mobile compact label */}
              <span className="relative z-10 mt-1 text-[10px] font-medium leading-none md:hidden truncate max-w-[60px]">
                {tab.label}
              </span>

              {/* Desktop active dot */}
              <span
                aria-hidden="true"
                className={cn(
                  "hidden md:block relative z-10 mt-1 w-1 h-1 rounded-full transition-opacity",
                  isActive ? "bg-foreground opacity-100" : "opacity-0"
                )}
              />
            </motion.button>
          );
        })}
      </nav>
    </div>
  );
}
