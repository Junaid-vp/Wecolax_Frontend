import type { Metadata } from "next";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { DashboardStage } from "@/components/dashboard/dashboard-stage";

export const metadata: Metadata = {
  title: "Creator Dashboard | WeColax",
  robots: { index: false, follow: false },
};

export default function CreatorDashboardPage() {
  return (
    <DashboardShell expectedRole="creator">
      <DashboardStage role="creator" />
    </DashboardShell>
  );
}
