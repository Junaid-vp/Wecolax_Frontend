"use client";

import { useState } from "react";
import {
  AlertTriangle,
  Briefcase,
  CheckCircle2,
  ChevronDown,
  Clock,
  Download,
  ExternalLink,
  Eye,
  Loader2,
  Lock,
  MessageSquare,
  RefreshCw,
  ShieldCheck,
  Star,
  Upload,
} from "lucide-react";
import {
  API_BASE_URL,
  ApiRequestError,
  type ProjectDetailItem,
  type ProjectStatus,
  type UserRole,
} from "@/lib/api";
import { toast } from "sonner";
import {
  useProjectsQuery,
  useReleaseProjectPayoutMutation,
} from "@/hooks/use-projects";
import { useAuthStore } from "@/stores/auth-store";
import { useChatStore } from "@/stores/chat-store";
import { Button } from "@/components/ui/button";
import { formatInrFromPaise } from "./agreement-modals";
import {
  ApproveConfirmModal,
  DisputeModal,
  ProtectedReviewModal,
  RevisionRequestModal,
  SubmitDeliverableModal,
} from "./delivery-modals";
import { ProjectReviewModal } from "./review-modal";

const STATUS_BADGE: Record<ProjectStatus, string> = {
  IN_PROGRESS: "border-blue-500/30 bg-blue-500/10 text-blue-600 dark:text-blue-400",
  SUBMITTED_FOR_REVIEW:
    "border-amber-500/30 bg-amber-500/10 text-amber-600 dark:text-amber-400",
  REVISION_REQUESTED:
    "border-orange-500/30 bg-orange-500/10 text-orange-600 dark:text-orange-400",
  COMPLETED:
    "border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  CANCELLED: "border-border bg-muted text-muted-foreground",
  DISPUTED: "border-destructive/30 bg-destructive/10 text-destructive",
};

export function ProjectsWorkspaceView({ role }: { role: UserRole }) {
  const { data: projects = [], isLoading } = useProjectsQuery(true);
  const setActiveDockTab = useAuthStore((s) => s.setActiveDockTab);
  const setActiveConversationId = useChatStore((s) => s.setActiveConversationId);
  const [mountTimeMs] = useState(() => Date.now());

  const [submitTarget, setSubmitTarget] = useState<ProjectDetailItem | null>(null);
  const [reviewTarget, setReviewTarget] = useState<{
    deliverableId: string;
    project: ProjectDetailItem;
  } | null>(null);
  const [approveTarget, setApproveTarget] = useState<ProjectDetailItem | null>(null);
  const [revisionTarget, setRevisionTarget] = useState<ProjectDetailItem | null>(null);
  const [disputeTarget, setDisputeTarget] = useState<ProjectDetailItem | null>(null);
  const [rateTarget, setRateTarget] = useState<ProjectDetailItem | null>(null);
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const toggleExpanded = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const jumpToChat = (conversationId: string) => {
    setActiveConversationId(conversationId);
    setActiveDockTab("messages");
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (projects.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-border/80 bg-card/50 p-12 text-center space-y-3">
        <div className="w-12 h-12 rounded-2xl border border-border bg-background mx-auto flex items-center justify-center">
          <Briefcase className="w-5 h-5 text-foreground" />
        </div>
        <h2 className="font-heading font-600 text-lg text-foreground">
          No active projects yet
        </h2>
        <p className="text-xs text-muted-foreground max-w-md mx-auto">
          {role === "business"
            ? "Once you negotiate in Chat, run /work-on, complete Payment Secured, and the creator accepts /work-start, your project tracker will appear here."
            : "Once a business completes Payment Secured and you accept /work-start in Chat, your active deliverables and revision tracker will appear here."}
        </p>
        <Button
          type="button"
          variant="outline"
          onClick={() => setActiveDockTab("messages")}
          className="rounded-xl cursor-pointer"
        >
          <MessageSquare className="w-4 h-4 mr-2" />
          Go to Messages
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {projects.map((project) => {
        const counterpartName =
          role === "business"
            ? project.creator.displayName || project.creator.fullName
            : project.business.businessName;
        const canSubmit =
          role === "creator" &&
          (project.status === "IN_PROGRESS" ||
            project.status === "REVISION_REQUESTED");
        const canReview =
          role === "business" && project.status === "SUBMITTED_FOR_REVIEW";
        const paymentStatus = project.agreement.payment?.status ?? "PENDING";
        const clearanceActive =
          project.status === "COMPLETED" &&
          paymentStatus === "RELEASE_PENDING" &&
          project.agreement.payment?.clearanceEndsAt &&
          new Date(project.agreement.payment.clearanceEndsAt).getTime() > mountTimeMs;

        const canDispute =
          ["IN_PROGRESS", "SUBMITTED_FOR_REVIEW", "REVISION_REQUESTED"].includes(
            project.status
          ) ||
          (role === "business" && Boolean(clearanceActive));
        const myExistingReview = (project.reviews ?? []).find(
          (r) => r.reviewerRole === role
        );
        const canLeaveReview =
          project.status === "COMPLETED" && !myExistingReview;
        const isExpanded = Boolean(expandedIds[project.id]);

        return (
          <article
            key={project.id}
            className="rounded-3xl border border-border bg-card p-5 sm:p-6 space-y-4 shadow-sm"
          >
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
              <div
                role="button"
                tabIndex={0}
                onClick={() => toggleExpanded(project.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    toggleExpanded(project.id);
                  }
                }}
                className="space-y-1.5 cursor-pointer flex-1 min-w-0"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="font-heading font-700 text-lg text-foreground">
                    {project.agreement.title}
                  </h2>
                  <span
                    className={`text-[11px] font-medium rounded-full border px-2.5 py-0.5 ${STATUS_BADGE[project.status]}`}
                  >
                    {project.status.replaceAll("_", " ")}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">
                  {role === "business" ? "Creator" : "Business"}:{" "}
                  <span className="font-medium text-foreground">{counterpartName}</span>{" "}
                  · {project.requirement.category} ·{" "}
                  <span className="font-medium text-foreground">
                    {formatInrFromPaise(project.agreement.agreedAmountPaise)}
                  </span>{" "}
                  · Due {new Date(project.deadline).toLocaleDateString("en-IN")} ·{" "}
                  {project.revisionsUsed}/{project.revisionsIncluded} rev ·{" "}
                  {project.deliverables.length} v
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => jumpToChat(project.conversationId)}
                  className="rounded-xl cursor-pointer"
                >
                  <MessageSquare className="w-3.5 h-3.5 mr-1.5" />
                  Open Chat
                </Button>

                {canSubmit && (
                  <Button
                    type="button"
                    size="sm"
                    onClick={() => setSubmitTarget(project)}
                    className="rounded-xl cursor-pointer"
                  >
                    <Upload className="w-3.5 h-3.5 mr-1.5" />
                    Submit Work (/submit)
                  </Button>
                )}

                {canReview && (
                  <>
                    <Button
                      type="button"
                      size="sm"
                      onClick={() => setApproveTarget(project)}
                      className="rounded-xl cursor-pointer"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 mr-1.5" />
                      Approve (/approve)
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      disabled={project.revisionsUsed >= project.revisionsIncluded}
                      onClick={() => setRevisionTarget(project)}
                      className="rounded-xl cursor-pointer"
                    >
                      <RefreshCw className="w-3.5 h-3.5 mr-1.5" />
                      Revision ({project.revisionsUsed}/{project.revisionsIncluded})
                    </Button>
                  </>
                )}

                {canDispute && (
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    onClick={() => setDisputeTarget(project)}
                    className="rounded-xl text-destructive hover:text-destructive cursor-pointer"
                  >
                    <AlertTriangle className="w-3.5 h-3.5 mr-1.5" />
                    Dispute
                  </Button>
                )}

                {canLeaveReview && (
                  <Button
                    type="button"
                    size="sm"
                    onClick={() => setRateTarget(project)}
                    className="rounded-xl cursor-pointer"
                  >
                    <Star className="w-3.5 h-3.5 mr-1.5" />
                    Leave Review
                  </Button>
                )}

                {project.status === "COMPLETED" &&
                  paymentStatus === "RELEASE_PENDING" && (
                    <ReleasePayoutButton
                      role={role}
                      projectId={project.id}
                      conversationId={project.conversationId}
                      clearanceEndsAt={project.agreement.payment?.clearanceEndsAt}
                      clearanceActive={role === "creator" && Boolean(clearanceActive)}
                    />
                  )}

                <Button
                  type="button"
                  size="icon-sm"
                  variant="ghost"
                  onClick={() => toggleExpanded(project.id)}
                  aria-label={isExpanded ? "Collapse project details" : "Expand project details"}
                  aria-expanded={isExpanded}
                  className="rounded-xl cursor-pointer"
                >
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      isExpanded ? "rotate-180" : ""
                    }`}
                  />
                </Button>
              </div>
            </div>

            {isExpanded && (
              <div className="space-y-5 pt-4 border-t border-border/60">
                {/* Summary KPIs */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div className="rounded-2xl border border-border/70 bg-muted/30 p-3">
                <p className="text-muted-foreground">Payment Secured</p>
                <p className="font-semibold text-foreground mt-1 flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                  {formatInrFromPaise(project.agreement.agreedAmountPaise)} ·{" "}
                  {paymentStatus}
                </p>
              </div>
              <div className="rounded-2xl border border-border/70 bg-muted/30 p-3">
                <p className="text-muted-foreground">Deadline</p>
                <p className="font-semibold text-foreground mt-1 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" />
                  {new Date(project.deadline).toLocaleDateString("en-IN")}
                </p>
              </div>
              <div className="rounded-2xl border border-border/70 bg-muted/30 p-3">
                <p className="text-muted-foreground">Revisions Used</p>
                <p className="font-semibold text-foreground mt-1">
                  {project.revisionsUsed} / {project.revisionsIncluded}
                </p>
              </div>
              <div className="rounded-2xl border border-border/70 bg-muted/30 p-3">
                <p className="text-muted-foreground">Deliveries Submitted</p>
                <p className="font-semibold text-foreground mt-1">
                  {project.deliverables.length} version
                  {project.deliverables.length === 1 ? "" : "s"}
                </p>
              </div>
            </div>

            {/* Locked Deliverables Brief */}
            <div className="rounded-2xl border border-border/70 bg-muted/20 p-3.5 text-xs space-y-1">
              <p className="font-semibold text-foreground">Locked Scope &amp; Deliverables</p>
              <p className="text-muted-foreground">{project.agreement.deliverables}</p>
              {project.agreement.acceptanceCriteria && (
                <p className="text-muted-foreground">
                  <span className="font-medium text-foreground">Quality Criteria:</span>{" "}
                  {project.agreement.acceptanceCriteria}
                </p>
              )}
            </div>

            {/* Deliverables History */}
            {project.deliverables.length > 0 && (
              <div className="space-y-2.5">
                <p className="text-xs font-semibold text-foreground">
                  Submitted Deliverables
                </p>
                <div className="space-y-2">
                  {project.deliverables.map((deliv) => (
                    <div
                      key={deliv.id}
                      className="rounded-2xl border border-border bg-background/60 p-3.5 text-xs space-y-2.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-foreground">
                            Deliverable v{deliv.version}
                          </span>
                          {deliv.isFinalApproved ? (
                            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 px-2 py-0.5 text-[10px] font-medium">
                              <CheckCircle2 className="w-3 h-3" />
                              Approved &amp; Unlocked
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 px-2 py-0.5 text-[10px] font-medium">
                              <Lock className="w-3 h-3" />
                              {deliv.isReviewExpired
                                ? "48h Window Expired"
                                : "48h Protected Review"}
                            </span>
                          )}
                        </div>

                        <Button
                          type="button"
                          size="sm"
                          variant="outline"
                          onClick={() =>
                            setReviewTarget({ deliverableId: deliv.id, project })
                          }
                          className="h-8 rounded-xl text-xs cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5 mr-1.5" />
                          {deliv.isFinalApproved
                            ? "Inspect Deliverable"
                            : "Open Protected Viewer"}
                        </Button>
                      </div>

                      <p className="text-muted-foreground">{deliv.deliveryNote}</p>

                      {deliv.firstViewedAt && (
                        <p className="text-[11px] text-muted-foreground">
                          First reviewed by business:{" "}
                          {new Date(deliv.firstViewedAt).toLocaleString("en-IN")}
                        </p>
                      )}

                      {deliv.approvalProofHash && (
                        <p className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400 break-all">
                          SHA-256 Approval Proof: {deliv.approvalProofHash}
                        </p>
                      )}

                      {/* Unlocked Downloadable Files & Original URLs */}
                      {(deliv.unlockedLinks?.length ||
                        deliv.vaultFiles.some((vf) => vf.downloadUrl)) && (
                        <div className="pt-2 border-t border-border/60 flex flex-wrap gap-2">
                          {deliv.vaultFiles.map(
                            (vf) =>
                              vf.downloadUrl && (
                                <a
                                  key={vf.index}
                                  href={`${API_BASE_URL}${vf.downloadUrl}`}
                                  className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-muted/50 px-2.5 py-1 text-[11px] font-medium text-foreground hover:bg-muted"
                                >
                                  <Download className="w-3 h-3" />
                                  {vf.originalName}
                                </a>
                              )
                          )}
                          {(deliv.unlockedLinks ?? []).map((ul, idx) => (
                            <a
                              key={`${ul.url}-${idx}`}
                              href={ul.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-medium text-emerald-700 dark:text-emerald-300 hover:underline"
                            >
                              <ExternalLink className="w-3 h-3" />
                              {ul.label} ({ul.host})
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Revision History */}
            {project.revisions.length > 0 && (
              <div className="space-y-2">
                <p className="text-xs font-semibold text-foreground">
                  Revision History
                </p>
                <div className="space-y-1.5">
                  {project.revisions.map((rev) => (
                    <div
                      key={rev.id}
                      className="rounded-xl border border-orange-500/25 bg-orange-500/5 px-3 py-2 text-xs"
                    >
                      <div className="flex items-center justify-between font-medium text-foreground">
                        <span>Revision #{rev.revisionNumber}</span>
                        <span className="text-[11px] text-muted-foreground">
                          Deadline extended to{" "}
                          {new Date(rev.extendedDeadline).toLocaleDateString("en-IN")}
                        </span>
                      </div>
                      <p className="text-muted-foreground mt-0.5">{rev.instructions}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Verified Reviews */}
            {(project.reviews ?? []).length > 0 && (
              <div className="space-y-2">
                <p className="text-xs font-semibold text-foreground">
                  Verified Reviews
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {(project.reviews ?? []).map((rev) => (
                    <div
                      key={rev.id}
                      className="rounded-xl border border-border bg-muted/30 px-3 py-2.5 text-xs space-y-1"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-foreground capitalize">
                          {rev.reviewerRole === role
                            ? "Your Review"
                            : `${rev.reviewerRole} Review`}
                        </span>
                        <span className="inline-flex items-center gap-1 font-semibold text-foreground">
                          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                          {rev.rating}.0
                        </span>
                      </div>
                      <p className="text-muted-foreground">{rev.comment}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Dispute History */}
            {project.disputes.length > 0 && (
              <div className="space-y-2">
                <p className="text-xs font-semibold text-destructive">Disputes</p>
                {project.disputes.map((d) => (
                  <div
                    key={d.id}
                    className="rounded-xl border border-destructive/30 bg-destructive/5 px-3 py-2 text-xs space-y-1"
                  >
                    <div className="flex items-center justify-between font-semibold text-destructive">
                      <span>
                        {d.reason} · {d.status}
                      </span>
                      <span className="text-[11px] font-normal">
                        Raised by {d.raisedByRole}
                      </span>
                    </div>
                    <p className="text-muted-foreground">{d.evidenceNotes}</p>
                    {d.resolutionNote && (
                      <p className="text-foreground font-medium">
                        Admin Resolution: {d.resolutionNote}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
              </div>
            )}
          </article>
        );
      })}

      {submitTarget && (
        <SubmitDeliverableModal
          open={Boolean(submitTarget)}
          onOpenChange={(val) => !val && setSubmitTarget(null)}
          projectId={submitTarget.id}
          conversationId={submitTarget.conversationId}
          nextVersion={submitTarget.currentVersion + 1}
        />
      )}

      {reviewTarget && (
        <ProtectedReviewModal
          open={Boolean(reviewTarget)}
          onOpenChange={(val) => !val && setReviewTarget(null)}
          deliverableId={reviewTarget.deliverableId}
          projectId={reviewTarget.project.id}
          conversationId={reviewTarget.project.conversationId}
          role={role}
          revisionsUsed={reviewTarget.project.revisionsUsed}
          revisionsIncluded={reviewTarget.project.revisionsIncluded}
          onTriggerApprove={() => setApproveTarget(reviewTarget.project)}
          onTriggerRevision={() => setRevisionTarget(reviewTarget.project)}
          onTriggerDispute={() => setDisputeTarget(reviewTarget.project)}
        />
      )}

      {approveTarget && (
        <ApproveConfirmModal
          open={Boolean(approveTarget)}
          onOpenChange={(val) => !val && setApproveTarget(null)}
          projectId={approveTarget.id}
          conversationId={approveTarget.conversationId}
          version={approveTarget.currentVersion}
        />
      )}

      {revisionTarget && (
        <RevisionRequestModal
          open={Boolean(revisionTarget)}
          onOpenChange={(val) => !val && setRevisionTarget(null)}
          projectId={revisionTarget.id}
          conversationId={revisionTarget.conversationId}
          revisionsUsed={revisionTarget.revisionsUsed}
          revisionsIncluded={revisionTarget.revisionsIncluded}
        />
      )}

      {disputeTarget && (
        <DisputeModal
          open={Boolean(disputeTarget)}
          onOpenChange={(val) => !val && setDisputeTarget(null)}
          projectId={disputeTarget.id}
          conversationId={disputeTarget.conversationId}
          role={role}
        />
      )}

      {rateTarget && (
        <ProjectReviewModal
          open={Boolean(rateTarget)}
          onOpenChange={(val) => !val && setRateTarget(null)}
          projectId={rateTarget.id}
          projectTitle={rateTarget.agreement.title}
          counterpartName={
            role === "business"
              ? rateTarget.creator.displayName || rateTarget.creator.fullName
              : rateTarget.business.businessName
          }
          role={role}
        />
      )}
    </div>
  );
}

function ReleasePayoutButton({
  role,
  projectId,
  conversationId,
  clearanceEndsAt,
  clearanceActive,
}: {
  role: UserRole;
  projectId: string;
  conversationId: string;
  clearanceEndsAt?: string | null;
  clearanceActive: boolean;
}) {
  const releaseMutation = useReleaseProjectPayoutMutation(
    projectId,
    conversationId
  );

  const handleRelease = async () => {
    try {
      await releaseMutation.mutateAsync();
      toast.success("Payout released to creator's linked bank account!");
    } catch (err) {
      toast.error(
        err instanceof ApiRequestError
          ? err.message
          : "Could not release payout."
      );
    }
  };

  return (
    <Button
      type="button"
      size="sm"
      variant="outline"
      disabled={clearanceActive || releaseMutation.isPending}
      onClick={handleRelease}
      title={
        role === "business"
          ? "Skip 48h clearance hold and release payout immediately"
          : clearanceActive && clearanceEndsAt
            ? `Available after 48h clearance (${new Date(clearanceEndsAt).toLocaleString("en-IN")})`
            : "Release held Razorpay Route payout to bank"
      }
      className="rounded-xl cursor-pointer"
    >
      {releaseMutation.isPending && (
        <Loader2 className="w-3.5 h-3.5 mr-1.5 animate-spin" />
      )}
      <ShieldCheck className="w-3.5 h-3.5 mr-1.5 text-emerald-500" />
      {role === "business"
        ? "Release Now (Skip 48h)"
        : clearanceActive
          ? "48h Clearance Hold"
          : "Release Payout"}
    </Button>
  );
}
