"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  Check,
  CheckCheck,
  Eye,
  ImagePlus,
  Loader2,
  Lock,
  RefreshCw,
  Send,
  X,
} from "lucide-react";
import { toast } from "sonner";
import {
  ApiRequestError,
  type ChatConversation,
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
import { useCurrentUserQuery } from "@/hooks/use-auth";
import { presenceKey, useChatStore } from "@/stores/chat-store";
import { CreatorPublicPreview } from "@/components/dashboard/profile/creator-public-preview";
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

  const activeConversationId = useChatStore((s) => s.activeConversationId);
  const setActiveConversationId = useChatStore((s) => s.setActiveConversationId);
  const presenceByUser = useChatStore((s) => s.presenceByUser);
  const typingByConversation = useChatStore((s) => s.typingByConversation);

  const activeConversation: ChatConversation | null =
    conversations.find((c) => c.id === activeConversationId) ?? null;

  const { data: detail, isLoading: loadingMessages } =
    useConversationMessagesQuery(activeConversationId);

  const respondMutation = useRespondWorkRequestMutation();
  const sendMutation = useSendMessageMutation();
  const markReadMutation = useMarkConversationReadMutation();

  const [text, setText] = useState("");
  const [attachmentUrl, setAttachmentUrl] = useState("");
  const [uploadingImage, setUploadingImage] = useState(false);
  const [portfolioCreatorId, setPortfolioCreatorId] = useState<string | null>(
    null
  );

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

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeConversationId || (!text.trim() && !attachmentUrl)) return;

    const socket = getChatSocket();
    socket.emit("typing:stop", activeConversationId);

    try {
      await sendMutation.mutateAsync({
        conversationId: activeConversationId,
        payload: {
          content: text.trim(),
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
      {/* Left Pane: Conversation List */}
      <aside
        className={cn(
          "border-r border-border flex flex-col min-h-0",
          activeConversationId ? "hidden md:flex" : "flex"
        )}
      >
        <div className="p-4 border-b border-border/70">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            {role === "business" ? "Incoming Requests & Chats" : "Sent Requests & Chats"}
          </p>
        </div>

        <div className="flex-1 overflow-y-auto divide-y divide-border/50">
          {loadingList ? (
            <div className="p-8 flex justify-center">
              <Loader2 className="w-5 h-5 animate-spin text-muted-foreground" />
            </div>
          ) : conversations.length === 0 ? (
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
                  onClick={() => setActiveConversationId(conv.id)}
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

      {/* Right Pane: Active Thread */}
      <div
        className={cn(
          "flex flex-col min-h-0",
          !activeConversationId ? "hidden md:flex" : "flex"
        )}
      >
        {!activeConversation ? (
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
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-semibold text-foreground truncate">
                          {activeConversation.counterpart.name}
                        </p>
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
                className="p-3 border-t border-border bg-background/80 space-y-2"
              >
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

                  <Input
                    value={text}
                    onChange={(e) => handleTyping(e.target.value)}
                    placeholder="Type a message..."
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
    </div>
  );
}
