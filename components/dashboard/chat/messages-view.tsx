"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  Check,
  CheckCheck,
  CreditCard,
  Eye,
  FileCheck2,
  ImagePlus,
  Loader2,
  Lock,
  Play,
  RefreshCw,
  Send,
  ShieldCheck,
  Slash,
  Upload,
  UserPlus,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { VerifiedBadge } from "@/components/ui/verified-badge";
import {
  ApiRequestError,
  type ChatAgreementSummary,
  type ChatConversation,
  type CreatorWorkInviteItem,
  type RequestStatus,
  type UserRole,
} from "@/lib/api";
import { uploadToCloudinary } from "@/lib/cloudinary";
import { getChatSocket } from "@/lib/socket";
import {
  useConversationMessagesQuery,
  useConversationsQuery,
  useCreatorShowcaseQuery,
  useMarkConversationReadMutation,
  useRespondWorkRequestMutation,
  useSendMessageMutation,
} from "@/hooks/use-chat";
import {
  useCancelAgreementMutation,
  useConversationAgreementQuery,
} from "@/hooks/use-projects";
import { useSubmitWorkRequestMutation } from "@/hooks/use-requirements";
import { useMyWorkInvitesQuery } from "@/hooks/use-reviews";
import { useCurrentUserQuery } from "@/hooks/use-auth";
import { useAuthStore } from "@/stores/auth-store";
import { presenceKey, useChatStore } from "@/stores/chat-store";
import { CreatorPublicPreview } from "@/components/dashboard/profile/creator-public-preview";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { ChatSystemCard } from "@/components/dashboard/chat/chat-system-card";
import { SlashCommandMenu } from "@/components/dashboard/chat/slash-command-menu";
import {
  getAvailableSlashCommands,
  type SlashCommandId,
} from "@/components/dashboard/chat/slash-commands";
import {
  formatInrFromPaise,
  PaymentSecuredModal,
  WorkOnAgreementModal,
  WorkStartModal,
} from "@/components/dashboard/projects/agreement-modals";
import {
  ApproveConfirmModal,
  DisputeModal,
  ProtectedReviewModal,
  RevisionRequestModal,
  SubmitDeliverableModal,
} from "@/components/dashboard/projects/delivery-modals";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

const STATUS_STYLE: Record<RequestStatus, string> = {
  PENDING: "border-amber-500/30 bg-amber-500/10 text-amber-600 dark:text-amber-400",
  ACCEPTED: "border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  REJECTED: "border-destructive/30 bg-destructive/10 text-destructive",
};

function formatLastSeen(iso: string | null): string {
  if (!iso) return "Offline";
  const date = new Date(iso);
  const diffMin = Math.floor((Date.now() - date.getTime()) / 60000);
  if (diffMin < 1) return "Last seen just now";
  if (diffMin < 60) return `Last seen ${diffMin}m ago`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `Last seen ${diffHr}h ago`;
  return `Last seen ${date.toLocaleDateString()}`;
}

export function MessagesView({ role }: { role: UserRole }) {
  const { data: currentUser } = useCurrentUserQuery();
  const { data: conversations = [], isLoading: loadingList } =
    useConversationsQuery(true);
  const { data: myInvites = [] } = useMyWorkInvitesQuery(role === "creator");
  const submitInviteRequestMutation = useSubmitWorkRequestMutation();

  const activeConversationId = useChatStore((s) => s.activeConversationId);
  const setActiveConversationId = useChatStore((s) => s.setActiveConversationId);
  const presenceByUser = useChatStore((s) => s.presenceByUser);
  const typingByConversation = useChatStore((s) => s.typingByConversation);

  const [selectedInviteId, setSelectedInviteId] = useState<string | null>(null);
  const selectedInvite: CreatorWorkInviteItem | null =
    role === "creator"
      ? myInvites.find((inv) => inv.id === selectedInviteId) ?? null
      : null;

  const activeConversation: ChatConversation | null =
    conversations.find((c) => c.id === activeConversationId) ?? null;

  const { data: detail, isLoading: loadingMessages } =
    useConversationMessagesQuery(activeConversationId);
  const { data: activeAgreement } =
    useConversationAgreementQuery(activeConversationId);

  const respondMutation = useRespondWorkRequestMutation();
  const sendMutation = useSendMessageMutation();
  const markReadMutation = useMarkConversationReadMutation();
  const cancelAgreementMutation = useCancelAgreementMutation(
    activeConversationId || "none"
  );
  const setActiveDockTab = useAuthStore((s) => s.setActiveDockTab);

  const [text, setText] = useState("");
  const [attachmentUrl, setAttachmentUrl] = useState("");
  const [uploadingImage, setUploadingImage] = useState(false);
  const [portfolioCreatorId, setPortfolioCreatorId] = useState<string | null>(
    null
  );

  // Slash command & project modal states
  const [workOnOpen, setWorkOnOpen] = useState(false);
  const [paymentModalAgreement, setPaymentModalAgreement] =
    useState<ChatAgreementSummary | null>(null);
  const [workStartOpen, setWorkStartOpen] = useState(false);
  const [submitOpen, setSubmitOpen] = useState(false);
  const [reviewDeliverableId, setReviewDeliverableId] = useState<string | null>(
    null
  );
  const [approveOpen, setApproveOpen] = useState(false);
  const [revisionOpen, setRevisionOpen] = useState(false);
  const [disputeOpen, setDisputeOpen] = useState(false);

  const { data: showcaseCreator } = useCreatorShowcaseQuery(portfolioCreatorId);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const typingTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Join active Socket.IO room & mark messages read
  useEffect(() => {
    if (!activeConversationId) return;
    const socket = getChatSocket();
    socket.emit("conversation:join", activeConversationId);
    void markReadMutation.mutateAsync(activeConversationId).catch(() => {});

    return () => {
      socket.emit("conversation:leave", activeConversationId);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeConversationId]);

  // Auto-scroll to latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [detail?.messages.length]);

  const getCounterpartStatus = (conv: ChatConversation) => {
    const key = presenceKey(conv.counterpart.role, conv.counterpart.id);
    const live = presenceByUser[key];
    const online = live ? live.online : conv.counterpart.online;
    const lastSeenAt = live ? live.lastSeenAt : conv.counterpart.lastSeenAt;
    return { online, lastSeenAt };
  };

  const handleTyping = (value: string) => {
    setText(value);
    if (!activeConversationId || detail?.status !== "ACCEPTED") return;

    const socket = getChatSocket();
    socket.emit("typing:start", activeConversationId);
    if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
    typingTimeoutRef.current = setTimeout(() => {
      socket.emit("typing:stop", activeConversationId);
    }, 1500);
  };

  const handleAttachImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingImage(true);
    const res = await uploadToCloudinary(file);
    setUploadingImage(false);
    if (res.success && res.url) {
      setAttachmentUrl(res.url);
    } else {
      toast.error(res.error || "Image upload failed.");
    }
  };

  const currentAgreement: ChatAgreementSummary | null =
    activeAgreement ??
    detail?.agreements?.[0] ??
    activeConversation?.latestAgreement ??
    null;

  const availableSlashCommands = activeConversation
    ? getAvailableSlashCommands({
        role,
        conversationStatus: activeConversation.status,
        agreement: currentAgreement,
      })
    : [];

  const triggerSlashCommand = (id: SlashCommandId) => {
    const cmd = availableSlashCommands.find((c) => c.id === id);
    if (!cmd) {
      toast.error(`/${id} is not available for your role.`);
      return;
    }
    if (!cmd.enabled) {
      toast.info(cmd.disabledReason || `/${id} is currently locked.`);
      return;
    }
    setText("");
    if (id === "work-on") setWorkOnOpen(true);
    else if (id === "work-start") setWorkStartOpen(true);
    else if (id === "submit") setSubmitOpen(true);
    else if (id === "approve") setApproveOpen(true);
    else if (id === "revision") setRevisionOpen(true);
    else if (id === "dispute") setDisputeOpen(true);
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeConversationId || (!text.trim() && !attachmentUrl)) return;

    const trimmed = text.trim();
    if (trimmed.startsWith("/") && !attachmentUrl) {
      const cmdToken = trimmed.split(/\s+/)[0].slice(1).toLowerCase() as SlashCommandId;
      const matched = availableSlashCommands.find((c) => c.id === cmdToken);
      if (matched) {
        triggerSlashCommand(matched.id);
        return;
      }
      toast.info(
        `Unknown command "${trimmed}". Type / to see available workflow commands.`
      );
      return;
    }

    const socket = getChatSocket();
    socket.emit("typing:stop", activeConversationId);

    try {
      await sendMutation.mutateAsync({
        conversationId: activeConversationId,
        payload: {
          content: trimmed,
          attachmentUrl: attachmentUrl || undefined,
          attachmentType: attachmentUrl ? "image" : undefined,
        },
      });
      setText("");
      setAttachmentUrl("");
    } catch (err) {
      toast.error(
        err instanceof ApiRequestError ? err.message : "Failed to send message."
      );
    }
  };

  const handleCancelPreStartAgreement = async () => {
    if (!currentAgreement) return;
    try {
      await cancelAgreementMutation.mutateAsync({
        agreementId: currentAgreement.id,
        reason:
          currentAgreement.status === "PAYMENT_SECURED"
            ? "Cancelled by business prior to creator /work-start"
            : "Unpaid agreement cancelled by business",
      });
      toast.info(
        currentAgreement.status === "PAYMENT_SECURED"
          ? "Agreement cancelled & secured payment refunded."
          : "Draft agreement cancelled."
      );
    } catch (err) {
      toast.error(
        err instanceof ApiRequestError
          ? err.message
          : "Could not cancel agreement."
      );
    }
  };

  const handleRespond = async (action: "ACCEPT" | "REJECT") => {
    if (!activeConversationId) return;
    try {
      await respondMutation.mutateAsync({
        conversationId: activeConversationId,
        action,
      });
      toast.success(
        action === "ACCEPT"
          ? "Request accepted! Chat is now unlocked."
          : "Request rejected."
      );
    } catch (err) {
      toast.error(
        err instanceof ApiRequestError ? err.message : "Action failed."
      );
    }
  };

  return (
    <div className="rounded-3xl border border-border bg-card overflow-hidden grid grid-cols-1 md:grid-cols-[320px_1fr] h-[calc(100dvh-14rem)] min-h-[480px] shadow-sm">
      {/* Left Pane: Conversation List & Brand Invitations */}
      <aside
        className={cn(
          "border-r border-border flex flex-col min-h-0",
          activeConversationId || selectedInvite ? "hidden md:flex" : "flex"
        )}
      >
        <div className="p-4 border-b border-border/70">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            {role === "business" ? "Incoming Requests & Chats" : "Invitations & Chats"}
          </p>
        </div>

        <div className="flex-1 overflow-y-auto divide-y divide-border/50">
          {role === "creator" && myInvites.length > 0 && (
            <div className="bg-emerald-500/5 border-b border-emerald-500/20">
              <div className="px-3.5 py-2 flex items-center justify-between text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                <span className="inline-flex items-center gap-1.5">
                  <UserPlus className="w-3.5 h-3.5" />
                  Brand Invitations
                </span>
                <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px]">
                  {myInvites.length}
                </span>
              </div>
              {myInvites.map((inv) => (
                <button
                  key={inv.id}
                  type="button"
                  onClick={() => {
                    setActiveConversationId(null);
                    setSelectedInviteId(inv.id);
                  }}
                  className={cn(
                    "w-full text-left px-3.5 py-3 flex items-start gap-3 transition-colors cursor-pointer hover:bg-emerald-500/10 border-t border-emerald-500/15",
                    selectedInvite?.id === inv.id && "bg-emerald-500/15"
                  )}
                >
                  {inv.business.logoUrl ? (
                    <img
                      src={inv.business.logoUrl}
                      alt={inv.business.businessName}
                      className="w-10 h-10 rounded-full object-cover border border-border shrink-0"
                    />
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs font-semibold shrink-0">
                      {inv.business.businessName.slice(0, 2).toUpperCase()}
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-semibold text-foreground truncate">
                        {inv.business.businessName}
                      </p>
                      <span className="text-[10px] font-medium rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 px-2 py-0.5 shrink-0">
                        INVITED
                      </span>
                    </div>
                    <p className="text-[11px] font-medium text-foreground/80 truncate mt-0.5">
                      {inv.requirement.title}
                    </p>
                    <p className="text-xs text-muted-foreground truncate mt-0.5">
                      {inv.message}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          )}

          {loadingList ? (
            <div className="p-8 flex justify-center">
              <Loader2 className="w-5 h-5 animate-spin text-muted-foreground" />
            </div>
          ) : conversations.length === 0 && myInvites.length === 0 ? (
            <div className="p-8 text-center text-xs text-muted-foreground">
              {role === "business"
                ? "No creator requests yet. Post a work requirement to receive requests."
                : "No conversations yet. Send a work request from Discover."}
            </div>
          ) : (
            conversations.map((conv) => {
              const { online } = getCounterpartStatus(conv);
              const isSelected = conv.id === activeConversationId;
              const isTyping = typingByConversation[conv.id];

              return (
                <button
                  key={conv.id}
                  type="button"
                  onClick={() => {
                    setSelectedInviteId(null);
                    setActiveConversationId(conv.id);
                  }}
                  className={cn(
                    "w-full text-left p-3.5 flex items-start gap-3 transition-colors cursor-pointer hover:bg-muted/50",
                    isSelected && "bg-muted/70"
                  )}
                >
                  <div className="relative shrink-0">
                    {conv.counterpart.avatarUrl ? (
                      <img
                        src={conv.counterpart.avatarUrl}
                        alt={conv.counterpart.name}
                        className="w-10 h-10 rounded-full object-cover border border-border"
                      />
                    ) : (
                      <div className="w-10 h-10 rounded-full bg-foreground text-background flex items-center justify-center text-xs font-semibold">
                        {conv.counterpart.name.slice(0, 2).toUpperCase()}
                      </div>
                    )}
                    <span
                      className={cn(
                        "absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2 border-card",
                        online ? "bg-emerald-500" : "bg-muted-foreground/40"
                      )}
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-semibold text-foreground truncate">
                        {conv.counterpart.name}
                      </p>
                      <span
                        className={`text-[10px] font-medium rounded-full border px-2 py-0.5 shrink-0 ${STATUS_STYLE[conv.status]}`}
                      >
                        {conv.status}
                      </span>
                    </div>

                    <p className="text-[11px] font-medium text-muted-foreground truncate mt-0.5">
                      {conv.requirement.title}
                    </p>

                    <div className="flex items-center justify-between gap-2 mt-1">
                      <p className="text-xs text-muted-foreground truncate">
                        {isTyping
                          ? "Typing..."
                          : conv.lastMessage?.content ||
                            conv.workRequest.proposalMessage}
                      </p>
                      {conv.unreadCount > 0 && (
                        <span className="inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full bg-foreground text-background text-[10px] font-bold shrink-0">
                          {conv.unreadCount}
                        </span>
                      )}
                    </div>
                  </div>
                </button>
              );
            })
          )}
        </div>
      </aside>

      {/* Right Pane: Active Thread or Brand Invitation */}
      <div
        className={cn(
          "flex flex-col min-h-0",
          !activeConversationId && !selectedInvite ? "hidden md:flex" : "flex"
        )}
      >
        {selectedInvite ? (
          <InviteReplyPane
            key={selectedInvite.id}
            invite={selectedInvite}
            isPending={submitInviteRequestMutation.isPending}
            onBack={() => setSelectedInviteId(null)}
            onSubmit={async (payload) => {
              try {
                const res = await submitInviteRequestMutation.mutateAsync({
                  requirementId: selectedInvite.requirement.id,
                  payload,
                });
                toast.success("Proposal sent in response to invitation!");
                setSelectedInviteId(null);
                setActiveConversationId(res.conversationId);
              } catch (err) {
                toast.error(
                  err instanceof ApiRequestError
                    ? err.message
                    : "Could not send proposal."
                );
              }
            }}
          />
        ) : !activeConversation ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
            <p className="font-heading font-600 text-base text-foreground">
              Select a conversation
            </p>
            <p className="text-xs text-muted-foreground mt-1 max-w-xs">
              Review incoming creator requests, inspect their portfolio, and chat in real time.
            </p>
          </div>
        ) : (
          <>
            {/* Thread Header */}
            <div className="px-4 py-3 border-b border-border flex items-center justify-between gap-3 bg-background/60">
              <div className="flex items-center gap-2.5 min-w-0">
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => setActiveConversationId(null)}
                  aria-label="Back to conversations"
                  className="md:hidden w-9 h-9 shrink-0 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                </Button>

                {(() => {
                  const { online, lastSeenAt } =
                    getCounterpartStatus(activeConversation);
                  const isTyping = typingByConversation[activeConversation.id];

                  return (
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <p className="text-sm font-semibold text-foreground truncate">
                          {activeConversation.counterpart.name}
                        </p>
                        {activeConversation.counterpart.isVerified && (
                          <VerifiedBadge />
                        )}
                        <span
                          className={cn(
                            "w-2 h-2 rounded-full shrink-0",
                            online ? "bg-emerald-500" : "bg-muted-foreground/40"
                          )}
                        />
                      </div>
                      <p className="text-[11px] text-muted-foreground truncate">
                        {isTyping
                          ? "Typing..."
                          : online
                            ? "Online"
                            : formatLastSeen(lastSeenAt)}
                      </p>
                    </div>
                  );
                })()}
              </div>

              {role === "business" && (
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    setPortfolioCreatorId(activeConversation.counterpart.id)
                  }
                  className="min-h-[36px] rounded-xl shrink-0 cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5 mr-1.5" />
                  View Portfolio
                </Button>
              )}
            </div>

            {/* Pinned Work Request Banner */}
            <div className="px-4 py-3 border-b border-border/70 bg-muted/30 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-semibold text-foreground">
                  {activeConversation.requirement.title}
                </p>
                <div className="flex flex-wrap items-center gap-2 text-[11px] text-muted-foreground">
                  <span className="font-medium text-foreground">
                    {activeConversation.workRequest.proposedPrice}
                  </span>
                  <span>· {activeConversation.workRequest.deliveryTimeline}</span>
                  <span className="inline-flex items-center gap-1">
                    <RefreshCw className="w-3 h-3" />
                    {activeConversation.workRequest.revisionsIncluded} revisions
                  </span>
                </div>
              </div>

              <p className="text-xs text-muted-foreground">
                {activeConversation.workRequest.proposalMessage}
              </p>

              {activeConversation.status === "PENDING" && role === "business" && (
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <Button
                    type="button"
                    size="sm"
                    onClick={() => void handleRespond("ACCEPT")}
                    disabled={respondMutation.isPending}
                    className="min-h-[36px] rounded-xl cursor-pointer"
                  >
                    <Check className="w-3.5 h-3.5 mr-1.5" />
                    Accept & Start Chat
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => void handleRespond("REJECT")}
                    disabled={respondMutation.isPending}
                    className="min-h-[36px] rounded-xl text-destructive hover:text-destructive cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5 mr-1.5" />
                    Reject
                  </Button>
                </div>
              )}

              {activeConversation.status === "PENDING" && role === "creator" && (
                <p className="text-[11px] text-amber-600 dark:text-amber-400 font-medium">
                  Request sent — waiting for the business to review your portfolio and accept.
                </p>
              )}

              {activeConversation.status === "REJECTED" && (
                <p className="text-[11px] text-destructive font-medium">
                  This work request was declined.
                </p>
              )}

              {/* Live Agreement / Project Workflow Action Bar */}
              {activeConversation.status === "ACCEPTED" && (
                <div className="pt-2 border-t border-border/60 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-[11px]">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                    {currentAgreement && currentAgreement.status !== "CANCELLED" ? (
                      <span className="text-muted-foreground">
                        Agreement:{" "}
                        <strong className="text-foreground">
                          {formatInrFromPaise(currentAgreement.agreedAmountPaise)}
                        </strong>{" "}
                        · {currentAgreement.status.replaceAll("_", " ")}
                        {currentAgreement.project
                          ? ` · Project ${currentAgreement.project.status.replaceAll("_", " ")} (${currentAgreement.project.revisionsUsed}/${currentAgreement.project.revisionsIncluded} rev)`
                          : ""}
                      </span>
                    ) : (
                      <span className="text-muted-foreground">
                        Ready to finalize? Business can type{" "}
                        <code className="font-mono text-foreground">/work-on</code> to lock terms &amp; secure payment.
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    {role === "business" &&
                      (!currentAgreement ||
                        currentAgreement.status === "CANCELLED" ||
                        currentAgreement.status === "BRAND_APPROVED") && (
                        <Button
                          type="button"
                          size="sm"
                          variant="outline"
                          onClick={() => setWorkOnOpen(true)}
                          className="h-7 rounded-lg text-[11px] px-2.5 cursor-pointer"
                        >
                          <FileCheck2 className="w-3 h-3 mr-1" />
                          {currentAgreement?.status === "BRAND_APPROVED"
                            ? "Edit /work-on"
                            : "/work-on"}
                        </Button>
                      )}

                    {role === "business" &&
                      currentAgreement?.status === "BRAND_APPROVED" && (
                        <>
                          <Button
                            type="button"
                            size="sm"
                            onClick={() =>
                              setPaymentModalAgreement(currentAgreement)
                            }
                            className="h-7 rounded-lg text-[11px] px-2.5 cursor-pointer"
                          >
                            <CreditCard className="w-3 h-3 mr-1" />
                            Pay {formatInrFromPaise(currentAgreement.agreedAmountPaise)}
                          </Button>
                          <Button
                            type="button"
                            size="sm"
                            variant="ghost"
                            disabled={cancelAgreementMutation.isPending}
                            onClick={handleCancelPreStartAgreement}
                            className="h-7 rounded-lg text-[11px] px-2 text-destructive cursor-pointer"
                          >
                            Cancel
                          </Button>
                        </>
                      )}

                    {role === "business" &&
                      currentAgreement?.status === "PAYMENT_SECURED" && (
                        <Button
                          type="button"
                          size="sm"
                          variant="ghost"
                          disabled={cancelAgreementMutation.isPending}
                          onClick={handleCancelPreStartAgreement}
                          className="h-7 rounded-lg text-[11px] px-2 text-destructive cursor-pointer"
                        >
                          Cancel &amp; Refund
                        </Button>
                      )}

                    {role === "creator" &&
                      currentAgreement?.status === "PAYMENT_SECURED" && (
                        <Button
                          type="button"
                          size="sm"
                          onClick={() => setWorkStartOpen(true)}
                          className="h-7 rounded-lg text-[11px] px-2.5 cursor-pointer"
                        >
                          <Play className="w-3 h-3 mr-1" />
                          /work-start
                        </Button>
                      )}

                    {role === "creator" &&
                      (currentAgreement?.project?.status === "IN_PROGRESS" ||
                        currentAgreement?.project?.status ===
                          "REVISION_REQUESTED") && (
                        <Button
                          type="button"
                          size="sm"
                          onClick={() => setSubmitOpen(true)}
                          className="h-7 rounded-lg text-[11px] px-2.5 cursor-pointer"
                        >
                          <Upload className="w-3 h-3 mr-1" />
                          /submit
                        </Button>
                      )}

                    {role === "business" &&
                      currentAgreement?.project?.status ===
                        "SUBMITTED_FOR_REVIEW" && (
                        <>
                          <Button
                            type="button"
                            size="sm"
                            onClick={() => setApproveOpen(true)}
                            className="h-7 rounded-lg text-[11px] px-2.5 cursor-pointer"
                          >
                            /approve
                          </Button>
                          <Button
                            type="button"
                            size="sm"
                            variant="outline"
                            disabled={
                              currentAgreement.project.revisionsUsed >=
                              currentAgreement.project.revisionsIncluded
                            }
                            onClick={() => setRevisionOpen(true)}
                            className="h-7 rounded-lg text-[11px] px-2.5 cursor-pointer"
                          >
                            /revision
                          </Button>
                        </>
                      )}
                  </div>
                </div>
              )}
            </div>

            {/* Messages Feed */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {loadingMessages ? (
                <div className="flex justify-center py-8">
                  <Loader2 className="w-5 h-5 animate-spin text-muted-foreground" />
                </div>
              ) : (detail?.messages ?? []).length === 0 ? (
                <div className="text-center text-xs text-muted-foreground py-10">
                  {activeConversation.status === "ACCEPTED"
                    ? "Request accepted! Say hello to start collaborating."
                    : "Messages will appear here once accepted."}
                </div>
              ) : (
                detail?.messages.map((msg) => {
                  if (msg.type && msg.type !== "TEXT") {
                    return (
                      <ChatSystemCard
                        key={msg.id}
                        msg={msg}
                        role={role}
                        counterpartName={activeConversation.counterpart.name}
                        agreement={currentAgreement}
                        onPayNow={() =>
                          currentAgreement &&
                          setPaymentModalAgreement(currentAgreement)
                        }
                        onWorkStart={() => setWorkStartOpen(true)}
                        onSubmitWork={() => setSubmitOpen(true)}
                        onOpenReview={(delivId) =>
                          setReviewDeliverableId(delivId)
                        }
                        onOpenApprove={() => setApproveOpen(true)}
                        onOpenRevision={() => setRevisionOpen(true)}
                        onOpenProjects={() => setActiveDockTab("projects")}
                      />
                    );
                  }

                  const isMine = msg.senderId === currentUser?.id;
                  return (
                    <div
                      key={msg.id}
                      className={cn(
                        "flex flex-col max-w-[78%]",
                        isMine ? "ml-auto items-end" : "mr-auto items-start"
                      )}
                    >
                      <div
                        className={cn(
                          "rounded-2xl px-3.5 py-2 text-sm space-y-2",
                          isMine
                            ? "bg-foreground text-background rounded-br-sm"
                            : "bg-muted text-foreground rounded-bl-sm"
                        )}
                      >
                        {msg.attachmentUrl && (
                          <img
                            src={msg.attachmentUrl}
                            alt="Attachment"
                            className="max-h-48 rounded-xl object-cover"
                          />
                        )}
                        {msg.content && (
                          <p className="whitespace-pre-wrap break-words">
                            {msg.content}
                          </p>
                        )}
                      </div>
                      <div className="flex items-center gap-1 mt-1 text-[10px] text-muted-foreground">
                        <span>
                          {new Date(msg.createdAt).toLocaleTimeString([], {
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </span>
                        {isMine &&
                          (msg.readAt ? (
                            <CheckCheck className="w-3 h-3 text-blue-500" />
                          ) : (
                            <Check className="w-3 h-3" />
                          ))}
                      </div>
                    </div>
                  );
                })
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Composer */}
            {activeConversation.status === "ACCEPTED" ? (
              <form
                onSubmit={handleSend}
                className="p-3 border-t border-border bg-background/80 space-y-2 relative"
              >
                {text.startsWith("/") && (
                  <SlashCommandMenu
                    commands={availableSlashCommands}
                    query={text}
                    onSelect={triggerSlashCommand}
                    onClose={() => setText("")}
                  />
                )}

                {attachmentUrl && (
                  <div className="relative inline-block">
                    <img
                      src={attachmentUrl}
                      alt="Upload preview"
                      className="h-16 rounded-lg border border-border object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => setAttachmentUrl("")}
                      aria-label="Remove attachment"
                      className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-destructive text-white flex items-center justify-center text-xs cursor-pointer"
                    >
                      ×
                    </button>
                  </div>
                )}

                <div className="flex items-center gap-2">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/gif"
                    onChange={handleAttachImage}
                    className="hidden"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={uploadingImage}
                    aria-label="Attach image"
                    className="w-10 h-10 shrink-0 cursor-pointer"
                  >
                    {uploadingImage ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <ImagePlus className="w-4 h-4" />
                    )}
                  </Button>

                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() =>
                      setText((prev) => (prev.startsWith("/") ? "" : "/"))
                    }
                    title="Project Slash Commands"
                    aria-label="Open slash commands"
                    className="w-9 h-9 shrink-0 cursor-pointer"
                  >
                    <Slash className="w-4 h-4" />
                  </Button>

                  <Input
                    value={text}
                    onChange={(e) => handleTyping(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Escape" && text.startsWith("/")) {
                        e.preventDefault();
                        setText("");
                      }
                    }}
                    placeholder={
                      role === "business"
                        ? "Type a message or /work-on, /approve, /revision..."
                        : "Type a message or /work-start, /submit..."
                    }
                    className="flex-1 h-10 rounded-xl"
                  />

                  <Button
                    type="submit"
                    size="icon"
                    disabled={
                      sendMutation.isPending || (!text.trim() && !attachmentUrl)
                    }
                    aria-label="Send message"
                    className="w-10 h-10 rounded-xl shrink-0 cursor-pointer"
                  >
                    {sendMutation.isPending ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Send className="w-4 h-4" />
                    )}
                  </Button>
                </div>
              </form>
            ) : (
              <div className="p-3 border-t border-border bg-muted/30 flex items-center justify-center gap-2 text-xs text-muted-foreground">
                <Lock className="w-3.5 h-3.5" />
                <span>
                  {activeConversation.status === "PENDING"
                    ? "Chat unlocks once the request is accepted."
                    : "Conversation closed."}
                </span>
              </div>
            )}
          </>
        )}
      </div>

      {showcaseCreator && (
        <CreatorPublicPreview
          profile={{
            ...showcaseCreator,
            createdAt: "",
            whatsapp: "",
            email: "",
            completionPercentage: 100,
            missingFields: [],
          }}
          open={Boolean(portfolioCreatorId)}
          onOpenChange={(val) => !val && setPortfolioCreatorId(null)}
        />
      )}

      {activeConversation && (
        <>
          <WorkOnAgreementModal
            open={workOnOpen}
            onOpenChange={setWorkOnOpen}
            conversation={activeConversation}
            existingAgreement={
              currentAgreement?.status === "BRAND_APPROVED"
                ? currentAgreement
                : null
            }
            onLockedForPayment={(agr) => setPaymentModalAgreement(agr)}
          />

          <PaymentSecuredModal
            open={Boolean(paymentModalAgreement)}
            onOpenChange={(val) => !val && setPaymentModalAgreement(null)}
            agreement={paymentModalAgreement}
            conversationId={activeConversation.id}
            businessEmail={currentUser?.email}
            businessName={currentUser?.name}
          />

          <WorkStartModal
            open={workStartOpen}
            onOpenChange={setWorkStartOpen}
            agreement={currentAgreement}
            conversationId={activeConversation.id}
          />

          {currentAgreement?.project && (
            <>
              <SubmitDeliverableModal
                open={submitOpen}
                onOpenChange={setSubmitOpen}
                projectId={currentAgreement.project.id}
                conversationId={activeConversation.id}
                nextVersion={currentAgreement.project.currentVersion + 1}
              />

              <ProtectedReviewModal
                open={Boolean(reviewDeliverableId)}
                onOpenChange={(val) => !val && setReviewDeliverableId(null)}
                deliverableId={reviewDeliverableId}
                projectId={currentAgreement.project.id}
                conversationId={activeConversation.id}
                role={role}
                revisionsUsed={currentAgreement.project.revisionsUsed}
                revisionsIncluded={currentAgreement.project.revisionsIncluded}
                onTriggerApprove={() => setApproveOpen(true)}
                onTriggerRevision={() => setRevisionOpen(true)}
                onTriggerDispute={() => setDisputeOpen(true)}
              />

              <ApproveConfirmModal
                open={approveOpen}
                onOpenChange={setApproveOpen}
                projectId={currentAgreement.project.id}
                conversationId={activeConversation.id}
                version={currentAgreement.project.currentVersion}
              />

              <RevisionRequestModal
                open={revisionOpen}
                onOpenChange={setRevisionOpen}
                projectId={currentAgreement.project.id}
                conversationId={activeConversation.id}
                revisionsUsed={currentAgreement.project.revisionsUsed}
                revisionsIncluded={currentAgreement.project.revisionsIncluded}
              />

              <DisputeModal
                open={disputeOpen}
                onOpenChange={setDisputeOpen}
                projectId={currentAgreement.project.id}
                conversationId={activeConversation.id}
                role={role}
              />
            </>
          )}
        </>
      )}
    </div>
  );
}

function InviteReplyPane({
  invite,
  isPending,
  onBack,
  onSubmit,
}: {
  invite: CreatorWorkInviteItem;
  isPending: boolean;
  onBack: () => void;
  onSubmit: (payload: {
    proposalMessage: string;
    proposedPrice: string;
    deliveryTimeline: string;
  }) => Promise<void>;
}) {
  const [proposalMessage, setProposalMessage] = useState(
    `Thanks for the invitation! I'd love to work on "${invite.requirement.title}".`
  );
  const [proposedPrice, setProposedPrice] = useState(invite.requirement.budget);
  const [deliveryTimeline, setDeliveryTimeline] = useState("5 days");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSubmit({
      proposalMessage: proposalMessage.trim(),
      proposedPrice: proposedPrice.trim(),
      deliveryTimeline: deliveryTimeline.trim(),
    });
  };

  return (
    <div className="flex flex-col h-full overflow-y-auto">
      <div className="px-4 py-3 border-b border-border flex items-center gap-2.5 bg-background/60">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={onBack}
          aria-label="Back to messages"
          className="md:hidden w-9 h-9 shrink-0 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
        </Button>
        <div>
          <p className="text-sm font-semibold text-foreground">
            {invite.business.businessName}
          </p>
          <p className="text-[11px] text-emerald-600 dark:text-emerald-400 font-medium">
            Direct Brand Invitation · {invite.business.city}, {invite.business.country}
          </p>
        </div>
      </div>

      <div className="p-5 space-y-5 max-w-2xl">
        <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4 space-y-1.5 text-xs">
          <p className="font-semibold text-emerald-700 dark:text-emerald-300">
            Invitation Message from {invite.business.businessName}
          </p>
          <p className="text-foreground leading-relaxed">{invite.message}</p>
        </div>

        <div className="rounded-2xl border border-border bg-muted/30 p-4 space-y-2 text-xs">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-heading font-600 text-base text-foreground">
              {invite.requirement.title}
            </h3>
            <span className="rounded-full border border-border bg-background px-2.5 py-0.5 text-[11px]">
              {invite.requirement.category}
            </span>
          </div>
          <p className="text-muted-foreground">{invite.requirement.description}</p>
          <p className="text-muted-foreground">
            <strong className="text-foreground">Deliverables:</strong>{" "}
            {invite.requirement.deliverables}
          </p>
          <p className="text-muted-foreground">
            <strong className="text-foreground">Budget:</strong>{" "}
            {invite.requirement.budget} ({invite.requirement.budgetType}) ·{" "}
            <strong className="text-foreground">
              {invite.requirement.maxRevisions} revisions
            </strong>
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="inv-reply-msg">Your Reply / Proposal *</Label>
            <Textarea
              id="inv-reply-msg"
              value={proposalMessage}
              onChange={(e) => setProposalMessage(e.target.value)}
              className="mt-1.5 min-h-[90px]"
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="inv-reply-price">Proposed Price *</Label>
              <Input
                id="inv-reply-price"
                value={proposedPrice}
                onChange={(e) => setProposedPrice(e.target.value)}
                className="mt-1.5"
                required
              />
            </div>
            <div>
              <Label htmlFor="inv-reply-time">Estimated Delivery *</Label>
              <Input
                id="inv-reply-time"
                value={deliveryTimeline}
                onChange={(e) => setDeliveryTimeline(e.target.value)}
                className="mt-1.5"
                required
              />
            </div>
          </div>

          <Button
            type="submit"
            disabled={isPending}
            className="rounded-xl cursor-pointer"
          >
            {isPending ? (
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            ) : (
              <Send className="w-4 h-4 mr-2" />
            )}
            Accept Invite &amp; Send Proposal
          </Button>
        </form>
      </div>
    </div>
  );
}
