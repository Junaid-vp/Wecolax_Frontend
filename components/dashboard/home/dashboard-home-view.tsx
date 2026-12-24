"use client";

import {
  ArrowUpRight,
  Briefcase,
  CheckCircle2,
  ClipboardList,
  Clock,
  Compass,
  Landmark,
  Loader2,
  MessageSquare,
  ShieldCheck,
  Star,
  Users,
  Wallet,
} from "lucide-react";
import type { PaymentStatus, UserRole } from "@/lib/api";
import { useDashboardSummaryQuery } from "@/hooks/use-projects";
import { useAuthStore } from "@/stores/auth-store";
import { formatInrFromPaise } from "@/components/dashboard/projects/agreement-modals";
import { Button } from "@/components/ui/button";

const LEDGER_BADGE: Record<PaymentStatus, string> = {
  PENDING: "border-border bg-muted text-muted-foreground",
  ORDER_CREATED: "border-border bg-muted text-muted-foreground",
  SECURED: "border-blue-500/30 bg-blue-500/10 text-blue-600 dark:text-blue-400",
  RELEASE_PENDING:
    "border-amber-500/30 bg-amber-500/10 text-amber-600 dark:text-amber-400",
  RELEASED:
    "border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  REFUND_PENDING:
    "border-orange-500/30 bg-orange-500/10 text-orange-600 dark:text-orange-400",
  REFUNDED: "border-border bg-muted text-muted-foreground",
  FAILED: "border-destructive/30 bg-destructive/10 text-destructive",
  DISPUTED: "border-destructive/30 bg-destructive/10 text-destructive",
};

export function DashboardHomeView({ role }: { role: UserRole }) {
  const { data: summary, isLoading } = useDashboardSummaryQuery(true);
  const setActiveDockTab = useAuthStore((s) => s.setActiveDockTab);

  if (isLoading || !summary) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {summary.role === "business" ? (
        <>
          {/* Business KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <KpiCard
              icon={Wallet}
              label="Total Spent"
              value={formatInrFromPaise(summary.stats.totalSpentPaise)}
              hint={`${formatInrFromPaise(summary.stats.releasedPaise)} released`}
            />
            <KpiCard
              icon={ShieldCheck}
              label="Payment Secured"
              value={formatInrFromPaise(summary.stats.paymentSecuredPaise)}
              hint="Held safely until approval"
              accent="emerald"
            />
            <KpiCard
              icon={Briefcase}
              label="Active Projects"
              value={String(summary.stats.activeProjectsCount)}
              hint={`${summary.stats.completedProjectsCount} completed`}
            />
            <KpiCard
              icon={ClipboardList}
              label="Open Requirements"
              value={String(summary.stats.openRequirementsCount)}
              hint={`${summary.stats.pendingRequestsCount} pending request${summary.stats.pendingRequestsCount === 1 ? "" : "s"}`}
            />
          </div>

          {/* Quick Actions */}
          <div className="rounded-3xl border border-border bg-card p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
            <div>
              <h2 className="font-heading font-600 text-base text-foreground">
                Quick Actions
              </h2>
              <p className="text-xs text-muted-foreground mt-0.5">
                {summary.stats.pendingRequestsCount > 0
                  ? `You have ${summary.stats.pendingRequestsCount} incoming creator request(s) waiting in Messages.`
                  : "Post a requirement or browse verified creators directly."}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button
                type="button"
                size="sm"
                onClick={() => setActiveDockTab("requirements")}
                className="rounded-xl cursor-pointer"
              >
                <ClipboardList className="w-3.5 h-3.5 mr-1.5" />
                Requirements
              </Button>
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => setActiveDockTab("professionals")}
                className="rounded-xl cursor-pointer"
              >
                <Users className="w-3.5 h-3.5 mr-1.5" />
                Find Creators
              </Button>
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => setActiveDockTab("messages")}
                className="rounded-xl cursor-pointer"
              >
                <MessageSquare className="w-3.5 h-3.5 mr-1.5" />
                Messages
              </Button>
            </div>
          </div>
        </>
      ) : (
        <>
          {/* Creator KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <KpiCard
              icon={Wallet}
              label="Total Earned"
              value={formatInrFromPaise(summary.stats.totalEarnedPaise)}
              hint="Released to your payout account"
              accent="emerald"
            />
            <KpiCard
              icon={Clock}
              label="Pending / Secured"
              value={formatInrFromPaise(
                summary.stats.pendingReleasePaise + summary.stats.securedInProgressPaise
              )}
              hint={`${formatInrFromPaise(summary.stats.pendingReleasePaise)} awaiting clearance`}
            />
            <KpiCard
              icon={Briefcase}
              label="Active Projects"
              value={String(summary.stats.activeProjectsCount)}
              hint={`${summary.stats.completedProjectsCount} completed`}
            />
            <KpiCard
              icon={Star}
              label="Verified Rating"
              value={
                summary.stats.averageRating
                  ? `${summary.stats.averageRating.toFixed(1)} ★`
                  : "New"
              }
              hint={`${summary.stats.reviewCount} verified review${summary.stats.reviewCount === 1 ? "" : "s"}`}
            />
          </div>

          {/* Payout Setup Alert or Quick Actions */}
          <div className="rounded-3xl border border-border bg-card p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
            <div>
              <h2 className="font-heading font-600 text-base text-foreground flex items-center gap-2">
                {summary.stats.payoutStatus === "NOT_CONFIGURED" ? (
                  <>
                    <Landmark className="w-4 h-4 text-amber-500" />
                    <span>Set Up Your Bank Payout Account</span>
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    <span>Workspace Overview</span>
                  </>
                )}
              </h2>
              <p className="text-xs text-muted-foreground mt-0.5">
                {summary.stats.payoutStatus === "NOT_CONFIGURED"
                  ? "Add your Bank Account & PAN in Profile so you can start funded Razorpay Route projects."
                  : summary.stats.pendingInvitesCount > 0
                    ? `You have ${summary.stats.pendingInvitesCount} direct brand invitation(s) waiting in Messages!`
                    : `${summary.stats.sentRequestsCount} pending work request(s) sent.`}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {summary.stats.payoutStatus === "NOT_CONFIGURED" && (
                <Button
                  type="button"
                  size="sm"
                  onClick={() => setActiveDockTab("profile")}
                  className="rounded-xl cursor-pointer"
                >
                  <Landmark className="w-3.5 h-3.5 mr-1.5" />
                  Setup Payout Bank
                </Button>
              )}
              <Button
                type="button"
                size="sm"
                variant={
                  summary.stats.payoutStatus === "NOT_CONFIGURED"
                    ? "outline"
                    : "default"
                }
                onClick={() => setActiveDockTab("discover")}
                className="rounded-xl cursor-pointer"
              >
                <Compass className="w-3.5 h-3.5 mr-1.5" />
                Discover Work
              </Button>
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => setActiveDockTab("messages")}
                className="rounded-xl cursor-pointer"
              >
                <MessageSquare className="w-3.5 h-3.5 mr-1.5" />
                Messages
              </Button>
            </div>
          </div>
        </>
      )}

      {/* Payment & Payout Ledger */}
      <section className="rounded-3xl border border-border bg-card p-5 sm:p-6 space-y-4 shadow-sm">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h2 className="font-heading font-600 text-base text-foreground">
              {role === "business" ? "Payment Secured Ledger" : "Payout & Earnings Ledger"}
            </h2>
            <p className="text-xs text-muted-foreground">
              Complete history of secured agreements, clearance holds, releases, and refunds.
            </p>
          </div>
          {summary.ledger.length > 0 && (
            <Button
              type="button"
              size="sm"
              variant="ghost"
              onClick={() => setActiveDockTab("projects")}
              className="rounded-xl text-xs cursor-pointer"
            >
              View Projects
              <ArrowUpRight className="w-3.5 h-3.5 ml-1" />
            </Button>
          )}
        </div>

        {summary.ledger.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border bg-muted/20 py-10 text-center text-xs text-muted-foreground">
            No payment transactions yet. Transactions appear here once a project agreement is funded.
          </div>
        ) : (
          <div className="divide-y divide-border/60">
            {summary.ledger.map((tx) => (
              <div
                key={tx.id}
                className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-semibold text-foreground truncate">
                      {tx.title}
                    </p>
                    <span
                      className={`text-[10px] font-medium rounded-full border px-2 py-0.5 ${LEDGER_BADGE[tx.status]}`}
                    >
                      {tx.status.replaceAll("_", " ")}
                    </span>
                  </div>
                  <p className="text-muted-foreground">
                    {role === "business" ? "Creator" : "Business"}:{" "}
                    <span className="text-foreground font-medium">
                      {tx.counterpartName}
                    </span>{" "}
                    · {tx.provider} ·{" "}
                    {new Date(tx.paidAt || tx.createdAt).toLocaleDateString("en-IN")}
                  </p>
                  {(tx.razorpayPaymentId || tx.razorpayTransferId || tx.razorpayRefundId) && (
                    <p className="text-[10px] font-mono text-muted-foreground truncate">
                      {[
                        tx.razorpayPaymentId && `Pay: ${tx.razorpayPaymentId}`,
                        tx.razorpayTransferId && `Transfer: ${tx.razorpayTransferId}`,
                        tx.razorpayRefundId && `Refund: ${tx.razorpayRefundId}`,
                      ]
                        .filter(Boolean)
                        .join(" · ")}
                    </p>
                  )}
                </div>

                <div className="text-left sm:text-right shrink-0">
                  <p className="font-heading font-700 text-base text-foreground">
                    {formatInrFromPaise(tx.amountPaise)}
                  </p>
                  {tx.releasedAt ? (
                    <p className="text-[11px] text-emerald-600 dark:text-emerald-400">
                      Released {new Date(tx.releasedAt).toLocaleDateString("en-IN")}
                    </p>
                  ) : tx.refundedAt ? (
                    <p className="text-[11px] text-muted-foreground">
                      Refunded {new Date(tx.refundedAt).toLocaleDateString("en-IN")}
                    </p>
                  ) : tx.clearanceEndsAt ? (
                    <p className="text-[11px] text-amber-600 dark:text-amber-400">
                      Clearance {new Date(tx.clearanceEndsAt).toLocaleDateString("en-IN")}
                    </p>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

function KpiCard({
  icon: Icon,
  label,
  value,
  hint,
  accent,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  hint: string;
  accent?: "emerald";
}) {
  return (
    <div className="rounded-3xl border border-border bg-card p-5 space-y-2 shadow-sm">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-muted-foreground">{label}</span>
        <div className="w-8 h-8 rounded-xl border border-border bg-muted/40 flex items-center justify-center">
          <Icon
            className={`w-4 h-4 ${
              accent === "emerald" ? "text-emerald-500" : "text-foreground"
            }`}
          />
        </div>
      </div>
      <p className="font-heading font-700 text-2xl text-foreground tracking-tight">
        {value}
      </p>
      <p className="text-[11px] text-muted-foreground">{hint}</p>
    </div>
  );
}
