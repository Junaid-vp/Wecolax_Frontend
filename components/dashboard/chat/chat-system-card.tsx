"use client";

import {
  AlertTriangle,
  CheckCircle2,
  CreditCard,
  Eye,
  FileCheck2,
  FolderKanban,
  Lock,
  Play,
  RefreshCw,
  ShieldCheck,
  Upload,
} from "lucide-react";
import type { ChatAgreementSummary, ChatMessage, UserRole } from "@/lib/api";
import { Button } from "@/components/ui/button";

export function ChatSystemCard({
  msg,
  role,
  counterpartName,
  agreement,
  onPayNow,
  onWorkStart,
  onSubmitWork,
  onOpenReview,
  onOpenApprove,
  onOpenRevision,
  onOpenProjects,
}: {
  msg: ChatMessage;
  role: UserRole;
  counterpartName: string;
  agreement: ChatAgreementSummary | null;
  onPayNow: () => void;
  onWorkStart: () => void;
  onSubmitWork: () => void;
  onOpenReview: (deliverableId: string) => void;
  onOpenApprove: () => void;
  onOpenRevision: () => void;
  onOpenProjects: () => void;
}) {
  const meta = (msg.metadata ?? {}) as Record<string, unknown>;
  const event = typeof meta.event === "string" ? meta.event : "";
  const deliverableId =
    typeof meta.deliverableId === "string" ? meta.deliverableId : null;

  const isDispute = msg.type === "SYSTEM_DISPUTE";
  const isPayment = msg.type === "SYSTEM_PAYMENT";
  const isDelivery = msg.type === "SYSTEM_DELIVERY";
  const isRevision = msg.type === "SYSTEM_REVISION";

  const Icon = isDispute
    ? AlertTriangle
    : isPayment
      ? ShieldCheck
      : isDelivery
        ? Lock
        : isRevision
          ? RefreshCw
          : FileCheck2;

  const agrStatus = agreement?.status ?? null;
  const projStatus = agreement?.project?.status ?? null;
  const revUsed = agreement?.project?.revisionsUsed ?? 0;
  const revIncluded = agreement?.project?.revisionsIncluded ?? 0;

  const isSystemSender = msg.senderRole === "system";
  const isMine = !isSystemSender && msg.senderRole === role;
  const actorLabel = isSystemSender
    ? "WeColax System"
    : isMine
      ? `You · ${role === "business" ? "Business" : "Creator"}`
      : `${counterpartName} · ${msg.senderRole === "business" ? "Business" : "Creator"}`;

  return (
    <div
      className={`my-2 flex ${
        isSystemSender
          ? "justify-center"
          : isMine
            ? "justify-end"
            : "justify-start"
      }`}
    >
      <div
        className={`w-full max-w-lg rounded-2xl border p-3.5 text-xs space-y-2.5 shadow-sm ${
          isDispute
            ? "border-destructive/40 bg-destructive/5"
            : isPayment || event === "PROJECT_APPROVED"
              ? "border-emerald-500/35 bg-emerald-500/5"
              : "border-border bg-muted/50"
        }`}
      >
        <div className="flex items-center justify-between gap-2 pb-1.5 border-b border-border/50">
          <span
            className={`text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full border ${
              isSystemSender
                ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                : isMine
                  ? "border-foreground/20 bg-foreground text-background"
                  : "border-border bg-background text-foreground"
            }`}
          >
            {actorLabel}
          </span>
          <span className="text-[10px] text-muted-foreground">
            {new Date(msg.createdAt).toLocaleString("en-IN", {
              dateStyle: "medium",
              timeStyle: "short",
            })}
          </span>
        </div>

        <div className="flex items-start gap-2.5">
          <div className="w-7 h-7 rounded-lg border border-border bg-background flex items-center justify-center shrink-0">
            <Icon
              className={`w-3.5 h-3.5 ${
                isDispute
                  ? "text-destructive"
                  : isPayment || event === "PROJECT_APPROVED"
                    ? "text-emerald-500"
                    : "text-foreground"
              }`}
            />
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-medium text-foreground leading-relaxed">
              {msg.content}
            </p>
          </div>
        </div>

        {/* Contextual CTA buttons synced to live workflow state */}
        <div className="flex flex-wrap sm:flex-nowrap items-center gap-2">
          {event === "AGREEMENT_BRAND_APPROVED" &&
            role === "business" &&
            agrStatus === "BRAND_APPROVED" && (
              <Button
                type="button"
                size="sm"
                onClick={onPayNow}
                className="h-8 rounded-xl text-xs cursor-pointer"
              >
                <CreditCard className="w-3.5 h-3.5 mr-1.5" />
                Pay &amp; Secure Payment
              </Button>
            )}

          {event === "PAYMENT_SECURED" &&
            role === "creator" &&
            agrStatus === "PAYMENT_SECURED" && (
              <Button
                type="button"
                size="sm"
                onClick={onWorkStart}
                className="h-8 rounded-xl text-xs cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 mr-1.5" />
                Accept &amp; Start Work (/work-start)
              </Button>
            )}

          {(event === "PROJECT_STARTED" || event === "REVISION_REQUESTED") &&
            role === "creator" &&
            (projStatus === "IN_PROGRESS" || projStatus === "REVISION_REQUESTED") && (
              <Button
                type="button"
                size="sm"
                onClick={onSubmitWork}
                className="h-8 rounded-xl text-xs cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5 mr-1.5" />
                Submit Work (/submit)
              </Button>
            )}

          {deliverableId &&
            (event === "DELIVERABLE_SUBMITTED" || event === "REVIEW_LINK_RENEWED") && (
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => onOpenReview(deliverableId)}
                className="h-8 rounded-xl text-xs cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5 mr-1.5" />
                Open Protected Review
              </Button>
            )}

          {event === "DELIVERABLE_SUBMITTED" &&
            role === "business" &&
            projStatus === "SUBMITTED_FOR_REVIEW" && (
              <>
                <Button
                  type="button"
                  size="sm"
                  onClick={onOpenApprove}
                  className="h-8 rounded-xl text-xs cursor-pointer"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 mr-1.5" />
                  Approve
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  disabled={revUsed >= revIncluded}
                  onClick={onOpenRevision}
                  className="h-8 rounded-xl text-xs cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5 mr-1.5" />
                  Revision ({revUsed}/{revIncluded})
                </Button>
              </>
            )}

          {event === "PROJECT_APPROVED" && (
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={onOpenProjects}
              className="h-8 rounded-xl text-xs cursor-pointer"
            >
              <FolderKanban className="w-3.5 h-3.5 mr-1.5" />
              {role === "business"
                ? "View Unlocked Files in Projects"
                : "View Project & Payout"}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
