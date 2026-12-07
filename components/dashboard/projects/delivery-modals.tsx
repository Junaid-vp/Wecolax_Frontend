"use client";

import { useEffect, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  ExternalLink,
  FileText,
  Link2,
  Loader2,
  Lock,
  Plus,
  RefreshCw,
  ShieldAlert,
  Trash2,
  Upload,
} from "lucide-react";
import { toast } from "sonner";
import {
  API_BASE_URL,
  ApiRequestError,
  type ProtectedReviewViewerPayload,
  type UserRole,
} from "@/lib/api";
import {
  useApproveProjectMutation,
  useOpenReviewViewerMutation,
  useRaiseDisputeMutation,
  useRenewReviewLinkMutation,
  useRequestRevisionMutation,
  useSubmitDeliverableMutation,
} from "@/hooks/use-projects";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

function extractErrorMessage(err: unknown, fallback: string): string {
  if (err instanceof ApiRequestError) {
    const firstField = err.fieldErrors
      ? Object.values(err.fieldErrors).flat()[0]
      : undefined;
    return firstField || err.message;
  }
  return fallback;
}

export function SubmitDeliverableModal({
  open,
  onOpenChange,
  projectId,
  conversationId,
  nextVersion,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  projectId: string;
  conversationId?: string;
  nextVersion: number;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {open && (
        <SubmitDeliverableForm
          key={`${projectId}-${nextVersion}`}
          onOpenChange={onOpenChange}
          projectId={projectId}
          conversationId={conversationId}
          nextVersion={nextVersion}
        />
      )}
    </Dialog>
  );
}

function SubmitDeliverableForm({
  onOpenChange,
  projectId,
  conversationId,
  nextVersion,
}: {
  onOpenChange: (open: boolean) => void;
  projectId: string;
  conversationId?: string;
  nextVersion: number;
}) {
  const submitMutation = useSubmitDeliverableMutation(projectId, conversationId);
  const [deliveryNote, setDeliveryNote] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [links, setLinks] = useState<Array<{ label: string; url: string }>>([]);
  const [linkLabel, setLinkLabel] = useState("");
  const [linkUrl, setLinkUrl] = useState("");

  const addLink = () => {
    const label = linkLabel.trim() || "Project Link";
    const url = linkUrl.trim();
    if (!url.startsWith("https://")) {
      toast.error("External links must start with https://");
      return;
    }
    if (links.length >= 5) {
      toast.error("Up to 5 external links per delivery.");
      return;
    }
    setLinks((prev) => [...prev, { label, url }]);
    setLinkLabel("");
    setLinkUrl("");
  };

  const handleFilePick = (e: React.ChangeEvent<HTMLInputElement>) => {
    const picked = Array.from(e.target.files ?? []);
    if (files.length + picked.length > 5) {
      toast.error("Up to 5 uploaded vault files per submission.");
      return;
    }
    setFiles((prev) => [...prev, ...picked]);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (files.length === 0 && links.length === 0) {
      toast.error("Upload at least one file or add an https:// deliverable link.");
      return;
    }
    try {
      await submitMutation.mutateAsync({
        deliveryNote: deliveryNote.trim(),
        links,
        files,
      });
      toast.success(
        `Deliverable v${nextVersion} submitted into WeColax Protected Vault!`
      );
      onOpenChange(false);
    } catch (err) {
      toast.error(extractErrorMessage(err, "Failed to submit deliverable."));
    }
  };

  return (
      <DialogContent className="sm:max-w-2xl max-h-[90dvh] overflow-y-auto p-6">
        <DialogHeader>
          <DialogTitle>/submit · Deliverable v{nextVersion}</DialogTitle>
          <DialogDescription>
            Files & links stay locked inside WeColax&apos;s 48h watermarked review vault. Original HD files & links unlock only after the Business approves.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 mt-2">
          <div>
            <Label htmlFor="deliv-note">Delivery Summary Note *</Label>
            <Textarea
              id="deliv-note"
              value={deliveryNote}
              onChange={(e) => setDeliveryNote(e.target.value)}
              placeholder="Explain what is delivered, changes completed, or staging login notes..."
              className="mt-1.5 min-h-[88px]"
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Private Vault File Upload */}
            <div className="rounded-2xl border border-border bg-muted/30 p-4 space-y-3">
              <div>
                <p className="text-xs font-semibold text-foreground">
                  Upload to WeColax Private Vault
                </p>
                <p className="text-[11px] text-muted-foreground mt-0.5">
                  Images, MP4/MOV/WebM previews, PDFs, ZIP (up to 50 MB each). Streamed watermarked; hidden from download until approved.
                </p>
              </div>

              <label className="flex items-center justify-center gap-2 border border-dashed border-border rounded-xl py-3 px-3 text-xs font-medium text-foreground cursor-pointer hover:bg-muted/60 transition-colors">
                <Upload className="w-4 h-4" />
                <span>Select Files ({files.length}/5)</span>
                <input
                  type="file"
                  multiple
                  accept="image/*,video/mp4,video/webm,video/quicktime,application/pdf,.zip"
                  onChange={handleFilePick}
                  className="hidden"
                />
              </label>

              {files.length > 0 && (
                <div className="space-y-1.5">
                  {files.map((f, idx) => (
                    <div
                      key={`${f.name}-${idx}`}
                      className="flex items-center justify-between gap-2 text-xs bg-background rounded-lg px-2.5 py-1.5 border border-border/70"
                    >
                      <span className="truncate">{f.name}</span>
                      <button
                        type="button"
                        onClick={() =>
                          setFiles((prev) => prev.filter((_, i) => i !== idx))
                        }
                        aria-label="Remove file"
                        className="text-destructive cursor-pointer shrink-0"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Masked External Links */}
            <div className="rounded-2xl border border-border bg-muted/30 p-4 space-y-3">
              <div>
                <p className="text-xs font-semibold text-foreground">
                  Protected External Links (4K Drive, Figma, Staging)
                </p>
                <p className="text-[11px] text-muted-foreground mt-0.5">
                  Original URLs are AES-encrypted on our server & masked until /approve. Use view-only permissions before approval.
                </p>
              </div>

              <div className="space-y-2">
                <Input
                  value={linkLabel}
                  onChange={(e) => setLinkLabel(e.target.value)}
                  placeholder="Label (e.g. 4K Drive / Staging Site)"
                  className="h-8 text-xs"
                />
                <div className="flex gap-1.5">
                  <Input
                    value={linkUrl}
                    onChange={(e) => setLinkUrl(e.target.value)}
                    placeholder="https://drive.google.com/..."
                    className="h-8 text-xs flex-1"
                  />
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={addLink}
                    className="h-8 px-2.5 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </Button>
                </div>
              </div>

              {links.length > 0 && (
                <div className="space-y-1.5">
                  {links.map((item, idx) => (
                    <div
                      key={`${item.url}-${idx}`}
                      className="flex items-center justify-between gap-2 text-xs bg-background rounded-lg px-2.5 py-1.5 border border-border/70"
                    >
                      <span className="truncate font-medium">{item.label}</span>
                      <button
                        type="button"
                        onClick={() =>
                          setLinks((prev) => prev.filter((_, i) => i !== idx))
                        }
                        aria-label="Remove link"
                        className="text-destructive cursor-pointer shrink-0"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="rounded-xl cursor-pointer"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={submitMutation.isPending}
              className="rounded-xl cursor-pointer"
            >
              {submitMutation.isPending && (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              )}
              Submit Deliverable v{nextVersion}
            </Button>
          </div>
        </form>
      </DialogContent>
  );
}

export function ProtectedReviewModal(props: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  deliverableId: string | null;
  projectId: string | null;
  conversationId?: string;
  role: UserRole;
  revisionsUsed: number;
  revisionsIncluded: number;
  onTriggerApprove?: () => void;
  onTriggerRevision?: () => void;
  onTriggerDispute?: () => void;
}) {
  return (
    <Dialog open={props.open} onOpenChange={props.onOpenChange}>
      {props.open && props.deliverableId && (
        <ProtectedReviewBody
          key={props.deliverableId}
          {...props}
          deliverableId={props.deliverableId}
        />
      )}
    </Dialog>
  );
}

function ProtectedReviewBody({
  onOpenChange,
  deliverableId,
  projectId,
  conversationId,
  role,
  revisionsUsed,
  revisionsIncluded,
  onTriggerApprove,
  onTriggerRevision,
  onTriggerDispute,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  deliverableId: string;
  projectId: string | null;
  conversationId?: string;
  role: UserRole;
  revisionsUsed: number;
  revisionsIncluded: number;
  onTriggerApprove?: () => void;
  onTriggerRevision?: () => void;
  onTriggerDispute?: () => void;
}) {
  const openViewerMutation = useOpenReviewViewerMutation();
  const renewMutation = useRenewReviewLinkMutation(
    projectId || "none",
    conversationId
  );

  const [viewer, setViewer] = useState<ProtectedReviewViewerPayload | null>(null);
  const [expiredState, setExpiredState] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    openViewerMutation
      .mutateAsync(deliverableId)
      .then((data) => {
        if (active) setViewer(data);
      })
      .catch((err) => {
        if (!active) return;
        if (err instanceof ApiRequestError && err.status === 410) {
          setExpiredState(true);
        } else {
          setLoadError(
            extractErrorMessage(err, "Unable to open protected review viewer.")
          );
        }
      });
    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [deliverableId]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "s") {
        e.preventDefault();
        toast.info("Saving/downloading is disabled until final approval.");
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleRenew = async () => {
    try {
      await renewMutation.mutateAsync();
      const refreshed = await openViewerMutation.mutateAsync(deliverableId);
      setViewer(refreshed);
      setExpiredState(false);
      toast.success("48-hour Protected Review window renewed!");
    } catch (err) {
      toast.error(extractErrorMessage(err, "Could not renew review link."));
    }
  };

  return (
      <DialogContent
        onContextMenu={(e) => e.preventDefault()}
        className="sm:max-w-4xl max-h-[92dvh] overflow-y-auto p-6 select-none"
      >
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Lock className="w-4 h-4 text-emerald-500" />
            <span>
              WeColax Protected Review Vault{" "}
              {viewer ? `· Deliverable v${viewer.version}` : ""}
            </span>
          </DialogTitle>
          <DialogDescription>
            {viewer?.isFinalApproved
              ? "Approved! Original files and links are unlocked for full download."
              : "48-hour expiring watermarked preview. Original URLs & downloads stay locked until /approve."}
          </DialogDescription>
        </DialogHeader>

        {openViewerMutation.isPending ? (
          <div className="py-16 flex flex-col items-center justify-center gap-2 text-xs text-muted-foreground">
            <Loader2 className="w-6 h-6 animate-spin" />
            <span>Decrypting vault preview stream...</span>
          </div>
        ) : expiredState ? (
          <div className="py-12 text-center space-y-4">
            <Clock className="w-10 h-10 mx-auto text-amber-500" />
            <div>
              <p className="font-semibold text-foreground">
                48-Hour Protected Review Window Expired
              </p>
              <p className="text-xs text-muted-foreground mt-1 max-w-md mx-auto">
                Expiring links prevent indefinite pre-approval access. Renew for another 48 hours to continue inspecting this delivery.
              </p>
            </div>
            <Button
              type="button"
              onClick={handleRenew}
              disabled={renewMutation.isPending}
              className="rounded-xl cursor-pointer"
            >
              {renewMutation.isPending && (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              )}
              <RefreshCw className="w-4 h-4 mr-2" />
              Renew 48h Review Link
            </Button>
          </div>
        ) : loadError ? (
          <div className="py-10 text-center text-sm text-destructive">
            {loadError}
          </div>
        ) : viewer ? (
          <div className="space-y-5 mt-2">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs rounded-xl border border-border bg-muted/40 px-3.5 py-2.5">
              <span>
                <strong className="text-foreground">Delivery Note:</strong>{" "}
                <span className="text-muted-foreground">{viewer.deliveryNote}</span>
              </span>
              {viewer.reviewExpiresAt && !viewer.isFinalApproved && (
                <span className="text-amber-600 dark:text-amber-400 font-medium inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  Expires {new Date(viewer.reviewExpiresAt).toLocaleString("en-IN")}
                </span>
              )}
            </div>

            {/* Streamed Vault Media with Repeating Watermark Overlay */}
            {viewer.mediaPreviews.map((media) => {
              const mediaUrl = `${API_BASE_URL}${media.streamUrl}`;
              const isVideo = media.mimeType.startsWith("video/");
              const isImage = media.mimeType.startsWith("image/");
              const isPdf = media.mimeType === "application/pdf";

              return (
                <div
                  key={media.index}
                  className="relative rounded-2xl border border-border overflow-hidden bg-black/90"
                >
                  <div className="px-3.5 py-2 bg-muted/80 text-xs font-medium text-foreground flex items-center justify-between border-b border-border">
                    <span>{media.originalName}</span>
                    <span className="text-[11px] text-muted-foreground">
                      {(media.sizeBytes / (1024 * 1024)).toFixed(2)} MB
                    </span>
                  </div>

                  <div className="relative min-h-[260px] flex items-center justify-center">
                    {isVideo ? (
                      <video
                        src={mediaUrl}
                        controls
                        controlsList="nodownload noplaybackrate"
                        disablePictureInPicture
                        crossOrigin="use-credentials"
                        onContextMenu={(e) => e.preventDefault()}
                        className="w-full max-h-[460px] object-contain"
                      />
                    ) : isImage ? (
                      <img
                        src={mediaUrl}
                        alt={media.originalName}
                        crossOrigin="use-credentials"
                        draggable={false}
                        onContextMenu={(e) => e.preventDefault()}
                        className="w-full max-h-[460px] object-contain"
                      />
                    ) : isPdf ? (
                      <iframe
                        src={`${mediaUrl}#toolbar=0&navpanes=0`}
                        title={media.originalName}
                        className="w-full h-[460px] bg-white"
                      />
                    ) : (
                      <div className="py-12 px-6 text-center text-xs text-white/80 space-y-2">
                        <FileText className="w-8 h-8 mx-auto opacity-80" />
                        <p>
                          Archive ({media.originalName}) stored securely in vault. Download unlocks upon /approve.
                        </p>
                      </div>
                    )}

                    {!viewer.isFinalApproved && (
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 overflow-hidden flex flex-wrap items-center justify-around gap-8 p-6 opacity-30"
                      >
                        {Array.from({ length: 6 }).map((_, i) => (
                          <span
                            key={i}
                            className="-rotate-12 text-white font-mono text-[11px] font-bold tracking-wider drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)]"
                          >
                            {viewer.watermarkText}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            {/* Embedded External Links (Drive / Figma / Loom / Staging) */}
            {viewer.embedPreviews.map((link, idx) => (
              <div
                key={`${link.label}-${idx}`}
                className="relative rounded-2xl border border-border overflow-hidden bg-muted/20"
              >
                <div className="px-3.5 py-2.5 bg-muted/60 text-xs flex items-center justify-between border-b border-border">
                  <div className="flex items-center gap-2 font-medium text-foreground">
                    <Link2 className="w-3.5 h-3.5" />
                    <span>{link.label}</span>
                    <span className="text-[11px] text-muted-foreground">
                      ({link.host})
                    </span>
                  </div>
                  {link.unlockedOriginalUrl ? (
                    <a
                      href={link.unlockedOriginalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-semibold hover:underline"
                    >
                      Open Original Link
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  ) : (
                    <span className="text-[11px] text-amber-600 dark:text-amber-400 font-medium">
                      OG Link Masked Until /approve
                    </span>
                  )}
                </div>

                {link.embedSupported && link.embedUrl ? (
                  <div className="relative">
                    <iframe
                      src={link.embedUrl}
                      title={link.label}
                      sandbox="allow-scripts allow-same-origin allow-forms allow-presentation"
                      className="w-full h-[420px] bg-background"
                    />
                    {!viewer.isFinalApproved && (
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute top-3 right-3 rounded-full bg-black/75 text-white text-[10px] font-mono px-3 py-1"
                      >
                        {viewer.watermarkText}
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="p-6 text-xs text-muted-foreground">
                    Host <strong className="text-foreground">{link.host}</strong>{" "}
                    cannot be embedded inside an iframe; its raw URL remains encrypted on the server and unlocks automatically once you click Approve.
                  </div>
                )}
              </div>
            ))}

            {/* Business Review Footer Actions */}
            {role === "business" && !viewer.isFinalApproved && (
              <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-border">
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    onOpenChange(false);
                    onTriggerDispute?.();
                  }}
                  className="text-destructive hover:text-destructive cursor-pointer"
                >
                  <AlertTriangle className="w-4 h-4 mr-1.5" />
                  Report Broken Link / Dispute
                </Button>

                <div className="flex flex-wrap gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    disabled={revisionsUsed >= revisionsIncluded}
                    onClick={() => {
                      onOpenChange(false);
                      onTriggerRevision?.();
                    }}
                    className="rounded-xl cursor-pointer"
                  >
                    <RefreshCw className="w-4 h-4 mr-1.5" />
                    Request Revision ({revisionsUsed}/{revisionsIncluded})
                  </Button>
                  <Button
                    type="button"
                    onClick={() => {
                      onOpenChange(false);
                      onTriggerApprove?.();
                    }}
                    className="rounded-xl cursor-pointer"
                  >
                    <CheckCircle2 className="w-4 h-4 mr-1.5" />
                    Approve & Unlock Originals
                  </Button>
                </div>
              </div>
            )}
          </div>
        ) : null}
      </DialogContent>
  );
}

export function ApproveConfirmModal({
  open,
  onOpenChange,
  projectId,
  conversationId,
  version,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  projectId: string;
  conversationId?: string;
  version: number;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {open && (
        <ApproveConfirmForm
          key={`${projectId}-v${version}`}
          onOpenChange={onOpenChange}
          projectId={projectId}
          conversationId={conversationId}
          version={version}
        />
      )}
    </Dialog>
  );
}

function ApproveConfirmForm({
  onOpenChange,
  projectId,
  conversationId,
  version,
}: {
  onOpenChange: (open: boolean) => void;
  projectId: string;
  conversationId?: string;
  version: number;
}) {
  const approveMutation = useApproveProjectMutation(projectId, conversationId);
  const [confirmed, setConfirmed] = useState(false);
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!confirmed) {
      toast.error("Please tick the approval confirmation.");
      return;
    }
    try {
      await approveMutation.mutateAsync(feedback.trim());
      toast.success(
        "Final delivery approved! Receipt emailed & original files unlocked."
      );
      onOpenChange(false);
    } catch (err) {
      toast.error(extractErrorMessage(err, "Approval failed."));
    }
  };

  return (
      <DialogContent className="sm:max-w-lg p-6">
        <DialogHeader>
          <DialogTitle>/approve · Confirm Final Delivery v{version}</DialogTitle>
          <DialogDescription>
            This records a permanent SHA-256 approval receipt, emails confirmation to your address, unlocks original HD links, and queues payout release after a 48h link-access check window.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 mt-2">
          <div>
            <Label htmlFor="app-feedback">Final Note (Optional)</Label>
            <Textarea
              id="app-feedback"
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              placeholder="Any closing feedback for the creator..."
              className="mt-1.5 min-h-[80px]"
            />
          </div>

          <label className="flex items-start gap-2.5 rounded-xl border border-border bg-muted/40 p-3 text-xs text-foreground cursor-pointer">
            <input
              type="checkbox"
              checked={confirmed}
              onChange={(e) => setConfirmed(e.target.checked)}
              className="mt-0.5 rounded border-border"
            />
            <span>
              I confirm I reviewed Deliverable v{version} inside WeColax, it satisfies the agreed deliverables, and I authorize unlocking originals & releasing payout.
            </span>
          </label>

          <div className="flex justify-end gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="rounded-xl cursor-pointer"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={!confirmed || approveMutation.isPending}
              className="rounded-xl cursor-pointer"
            >
              {approveMutation.isPending && (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              )}
              Approve & Release Payment
            </Button>
          </div>
        </form>
      </DialogContent>
  );
}

export function RevisionRequestModal({
  open,
  onOpenChange,
  projectId,
  conversationId,
  revisionsUsed,
  revisionsIncluded,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  projectId: string;
  conversationId?: string;
  revisionsUsed: number;
  revisionsIncluded: number;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {open && (
        <RevisionRequestForm
          key={`${projectId}-rev${revisionsUsed}`}
          onOpenChange={onOpenChange}
          projectId={projectId}
          conversationId={conversationId}
          revisionsUsed={revisionsUsed}
          revisionsIncluded={revisionsIncluded}
        />
      )}
    </Dialog>
  );
}

function RevisionRequestForm({
  onOpenChange,
  projectId,
  conversationId,
  revisionsUsed,
  revisionsIncluded,
}: {
  onOpenChange: (open: boolean) => void;
  projectId: string;
  conversationId?: string;
  revisionsUsed: number;
  revisionsIncluded: number;
}) {
  const revisionMutation = useRequestRevisionMutation(projectId, conversationId);
  const [instructions, setInstructions] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await revisionMutation.mutateAsync(instructions.trim());
      toast.success("Revision requested! Delivery deadline automatically extended (+48h min).");
      onOpenChange(false);
    } catch (err) {
      toast.error(extractErrorMessage(err, "Could not request revision."));
    }
  };

  return (
      <DialogContent className="sm:max-w-lg p-6">
        <DialogHeader>
          <DialogTitle>
            /revision · Request Changes ({revisionsUsed}/{revisionsIncluded} used)
          </DialogTitle>
          <DialogDescription>
            Provide specific, brief-based feedback so the creator knows exactly what to update. Requesting a revision extends the deadline by at least 48 hours.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 mt-2">
          <div>
            <Label htmlFor="rev-notes">Specific Revision Instructions *</Label>
            <Textarea
              id="rev-notes"
              value={instructions}
              onChange={(e) => setInstructions(e.target.value)}
              placeholder="e.g. Swap the opening 3s hook clip, adjust font contrast on slide 2..."
              className="mt-1.5 min-h-[110px]"
              required
            />
          </div>

          <div className="flex justify-end gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="rounded-xl cursor-pointer"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={revisionMutation.isPending}
              className="rounded-xl cursor-pointer"
            >
              {revisionMutation.isPending && (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              )}
              Send Revision ({revisionsUsed + 1}/{revisionsIncluded})
            </Button>
          </div>
        </form>
      </DialogContent>
  );
}

export function DisputeModal({
  open,
  onOpenChange,
  projectId,
  conversationId,
  role,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  projectId: string;
  conversationId?: string;
  role: UserRole;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {open && (
        <DisputeForm
          key={`${projectId}-${role}`}
          onOpenChange={onOpenChange}
          projectId={projectId}
          conversationId={conversationId}
          role={role}
        />
      )}
    </Dialog>
  );
}

function DisputeForm({
  onOpenChange,
  projectId,
  conversationId,
  role,
}: {
  onOpenChange: (open: boolean) => void;
  projectId: string;
  conversationId?: string;
  role: UserRole;
}) {
  const disputeMutation = useRaiseDisputeMutation(projectId, conversationId);
  const [reason, setReason] = useState(
    role === "business" ? "DELIVERABLE_OFF_BRIEF" : "UNFAIR_REJECTION"
  );
  const [evidenceNotes, setEvidenceNotes] = useState("");

  const reasonOptions =
    role === "business"
      ? [
          { value: "DELIVERABLE_OFF_BRIEF", label: "Work materially violates locked brief" },
          { value: "BROKEN_OR_REVOKED_LINK", label: "Broken / private / revoked deliverable link" },
          { value: "CREATOR_MISSED_DEADLINE", label: "Creator missed agreed deadline / ghosted" },
          { value: "PLAGIARISM_OR_LOW_QUALITY", label: "Plagiarized or unusable stock assets" },
        ]
      : [
          { value: "UNFAIR_REJECTION", label: "Work matches brief; unfair rejection after revisions" },
          { value: "BRAND_SILENT_REVIEW", label: "Business silent past 5-day review window" },
          { value: "SCOPE_CREEP_PRESSURE", label: "Business demanding unpaid out-of-scope work" },
        ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await disputeMutation.mutateAsync({
        reason,
        evidenceNotes: evidenceNotes.trim(),
      });
      toast.info("Dispute opened. Project & secured funds frozen for Admin audit.");
      onOpenChange(false);
    } catch (err) {
      toast.error(extractErrorMessage(err, "Could not open dispute."));
    }
  };

  return (
      <DialogContent className="sm:max-w-lg p-6">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-destructive">
            <ShieldAlert className="w-4 h-4" />
            <span>/dispute · Open Protected Dispute</span>
          </DialogTitle>
          <DialogDescription>
            Opening a dispute freezes project funds immediately. WeColax Admins inspect the locked Agreement, full stored Chat log, and original Deliverables before deciding refund, release, or split settlement.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 mt-2">
          <div>
            <Label htmlFor="disp-reason">Dispute Reason *</Label>
            <select
              id="disp-reason"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="mt-1.5 flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm"
            >
              {reasonOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <Label htmlFor="disp-notes">Evidence & Explanation *</Label>
            <Textarea
              id="disp-notes"
              value={evidenceNotes}
              onChange={(e) => setEvidenceNotes(e.target.value)}
              placeholder="Explain clearly what happened and reference agreement terms or chat timestamps..."
              className="mt-1.5 min-h-[110px]"
              required
            />
          </div>

          <div className="flex justify-end gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="rounded-xl cursor-pointer"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="destructive"
              disabled={disputeMutation.isPending}
              className="rounded-xl cursor-pointer"
            >
              {disputeMutation.isPending && (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              )}
              Submit Dispute & Freeze Funds
            </Button>
          </div>
        </form>
      </DialogContent>
  );
}
