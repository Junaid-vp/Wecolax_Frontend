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
import { DashboardHomeView } from "@/components/dashboard/home/dashboard-home-view";

export function DashboardStage({ role }: { role: UserRole }) {
  const { data: user } = useCurrentUserQuery();
  const activeDockTab = useAuthStore((state) => state.activeDockTab);

  const tabs = DOCK_TABS_BY_ROLE[role];
  const currentTab = tabs.find((t) => t.id === activeDockTab) ?? tabs[0];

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

      {currentTab.id === "home" ? (
        <DashboardHomeView role={role} />
      ) : currentTab.id === "profile" ? (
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
      ) : (
        <MessagesView role={role} />
      )}
    </section>
  );
}
