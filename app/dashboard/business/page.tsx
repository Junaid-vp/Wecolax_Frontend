import type { Metadata } from "next";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { DashboardStage } from "@/components/dashboard/dashboard-stage";

export const metadata: Metadata = {
  title: "Business Dashboard | WeColax",
  robots: { index: false, follow: false },
};

export default function BusinessDashboardPage() {
  return (
    <DashboardShell expectedRole="business">
      <DashboardStage role="business" />
    </DashboardShell>
  );
}
