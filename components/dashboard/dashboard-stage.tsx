"use client";

import type { UserRole } from "@/lib/api";
import { useCurrentUserQuery } from "@/hooks/use-auth";
import { useAuthStore } from "@/stores/auth-store";
import { DOCK_TABS_BY_ROLE } from "@/components/dashboard/dock-config";
import { BusinessProfileView } from "@/components/dashboard/profile/business-profile-view";
import { CreatorProfileView } from "@/components/dashboard/profile/creator-profile-view";
import { BusinessRequirementsView } from "@/components/dashboard/requirements/business-requirements-view";
import { CreatorDiscoverView } from "@/components/dashboard/discover/creator-discover-view";
import { MessagesView } from "@/components/dashboard/chat/messages-view";
import { ProjectsWorkspaceView } from "@/components/dashboard/projects/projects-workspace-view";
import { BusinessProfessionalsView } from "@/components/dashboard/professionals/business-professionals-view";

export function DashboardStage({ role }: { role: UserRole }) {
  const { data: user } = useCurrentUserQuery();
  const activeDockTab = useAuthStore((state) => state.activeDockTab);

  const tabs = DOCK_TABS_BY_ROLE[role];
  const currentTab = tabs.find((t) => t.id === activeDockTab) ?? tabs[0];
  const ActiveIcon = currentTab.icon;

  return (
    <section className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div>
          <h1 className="font-heading font-700 text-2xl sm:text-3xl tracking-tight text-foreground">
            {currentTab.label}
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            {user?.name ? `${user.name} · ` : ""}
            {role === "business" ? "Business Workspace" : "Creator Workspace"}
          </p>
        </div>
      </div>

      {currentTab.id === "profile" ? (
        role === "business" ? (
          <BusinessProfileView />
        ) : (
          <CreatorProfileView />
        )
      ) : currentTab.id === "requirements" && role === "business" ? (
        <BusinessRequirementsView />
      ) : currentTab.id === "professionals" && role === "business" ? (
        <BusinessProfessionalsView />
      ) : currentTab.id === "discover" && role === "creator" ? (
        <CreatorDiscoverView />
      ) : currentTab.id === "projects" ? (
        <ProjectsWorkspaceView role={role} />
      ) : currentTab.id === "messages" ? (
        <MessagesView role={role} />
      ) : (
        <div className="rounded-3xl border border-dashed border-border/80 bg-card/50 backdrop-blur-sm min-h-[52dvh] flex flex-col items-center justify-center p-8 text-center">
          <div className="w-12 h-12 rounded-2xl border border-border bg-background flex items-center justify-center mb-4 shadow-sm">
            <ActiveIcon className="w-5 h-5 text-foreground" />
          </div>
          <h2 className="font-heading font-600 text-lg text-foreground">
            {currentTab.label} view ready
          </h2>
          <p className="text-sm text-muted-foreground max-w-sm mt-1.5">
            Dashboard shell is active. Content and data modules for{" "}
            <span className="text-foreground font-medium">{currentTab.label}</span>{" "}
            will be added in the next phase.
          </p>
        </div>
      )}
    </section>
  );
}
