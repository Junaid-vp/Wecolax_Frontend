"use client";

import { useEffect } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  fetchConversationMessages,
  fetchConversations,
  fetchCreatorPublicShowcase,
  markConversationRead,
  respondToWorkRequest,
  sendChatMessage,
  type ChatMessage,
  type ConversationDetail,
  type UserRole,
} from "@/lib/api";
import { disconnectChatSocket, getChatSocket } from "@/lib/socket";
import { useChatStore } from "@/stores/chat-store";

export const CONVERSATIONS_QUERY_KEY = ["chat-conversations"] as const;

export function conversationMessagesKey(conversationId: string) {
  return ["chat-messages", conversationId] as const;
}

export function useConversationsQuery(enabled = true) {
  return useQuery({
    queryKey: CONVERSATIONS_QUERY_KEY,
    queryFn: fetchConversations,
    enabled,
  });
}

export function useConversationMessagesQuery(conversationId: string | null) {
  return useQuery({
    queryKey: conversationMessagesKey(conversationId || "none"),
    queryFn: () => fetchConversationMessages(conversationId!),
    enabled: Boolean(conversationId),
  });
}

export function useCreatorShowcaseQuery(creatorId: string | null) {
  return useQuery({
    queryKey: ["creator-showcase", creatorId],
    queryFn: () => fetchCreatorPublicShowcase(creatorId!),
    enabled: Boolean(creatorId),
  });
}

export function useRespondWorkRequestMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      conversationId,
      action,
    }: {
      conversationId: string;
      action: "ACCEPT" | "REJECT";
    }) => respondToWorkRequest(conversationId, action),
    onSuccess: (_data, vars) => {
      void queryClient.invalidateQueries({ queryKey: CONVERSATIONS_QUERY_KEY });
      void queryClient.invalidateQueries({
        queryKey: conversationMessagesKey(vars.conversationId),
      });
    },
  });
}

export function useSendMessageMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      conversationId,
      payload,
    }: {
      conversationId: string;
      payload: {
        content?: string;
        attachmentUrl?: string;
        attachmentType?: string;
      };
    }) => sendChatMessage(conversationId, payload),
    onSuccess: (_msg, vars) => {
      void queryClient.invalidateQueries({ queryKey: CONVERSATIONS_QUERY_KEY });
      void queryClient.invalidateQueries({
        queryKey: conversationMessagesKey(vars.conversationId),
      });
    },
  });
}

export function useMarkConversationReadMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: markConversationRead,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: CONVERSATIONS_QUERY_KEY });
    },
  });
}

export function useRealtimeChatSync(enabled: boolean) {
  const queryClient = useQueryClient();
  const setPresence = useChatStore((state) => state.setPresence);
  const setTyping = useChatStore((state) => state.setTyping);

  useEffect(() => {
    if (!enabled) {
      disconnectChatSocket();
      return;
    }

    const socket = getChatSocket();
    if (!socket.connected) {
      socket.connect();
    }

    const onPresenceUpdate = (payload: {
      role: UserRole;
      userId: string;
      online: boolean;
      lastSeenAt: string | null;
    }) => {
      setPresence(payload.role, payload.userId, {
        online: payload.online,
        lastSeenAt: payload.lastSeenAt,
      });
    };

    const onTypingUpdate = (payload: {
      conversationId: string;
      isTyping: boolean;
    }) => {
      setTyping(payload.conversationId, payload.isTyping);
    };

    const onMessageNew = (message: ChatMessage) => {
      queryClient.setQueryData<ConversationDetail | undefined>(
        conversationMessagesKey(message.conversationId),
        (prev) => {
          if (!prev) return prev;
          if (prev.messages.some((m) => m.id === message.id)) return prev;
          return { ...prev, messages: [...prev.messages, message] };
        }
      );
      void queryClient.invalidateQueries({ queryKey: CONVERSATIONS_QUERY_KEY });
    };

    const onRequestNew = () => {
      void queryClient.invalidateQueries({ queryKey: CONVERSATIONS_QUERY_KEY });
    };

    const onRequestUpdated = (payload: { conversationId: string }) => {
      void queryClient.invalidateQueries({ queryKey: CONVERSATIONS_QUERY_KEY });
      void queryClient.invalidateQueries({
        queryKey: conversationMessagesKey(payload.conversationId),
      });
    };

    const onMessagesRead = (payload: {
      conversationId: string;
      readerId: string;
      readAt: string;
    }) => {
      queryClient.setQueryData<ConversationDetail | undefined>(
        conversationMessagesKey(payload.conversationId),
        (prev) => {
          if (!prev) return prev;
          return {
            ...prev,
            messages: prev.messages.map((m) =>
              m.senderId !== payload.readerId && !m.readAt
                ? { ...m, readAt: payload.readAt }
                : m
            ),
          };
        }
      );
      void queryClient.invalidateQueries({ queryKey: CONVERSATIONS_QUERY_KEY });
    };

    const onWorkflowStateUpdated = (payload: {
      conversationId?: string;
      projectId?: string;
    }) => {
      void queryClient.invalidateQueries({ queryKey: CONVERSATIONS_QUERY_KEY });
      void queryClient.invalidateQueries({ queryKey: ["projects"] });
      void queryClient.invalidateQueries({ queryKey: ["dashboard-summary"] });
      if (payload?.conversationId) {
        void queryClient.invalidateQueries({
          queryKey: conversationMessagesKey(payload.conversationId),
        });
        void queryClient.invalidateQueries({
          queryKey: ["conversation-agreement", payload.conversationId],
        });
      }
      if (payload?.projectId) {
        void queryClient.invalidateQueries({
          queryKey: ["project-detail", payload.projectId],
        });
      }
    };

    const onInviteNew = () => {
      void queryClient.invalidateQueries({ queryKey: ["discover-requirements"] });
      void queryClient.invalidateQueries({ queryKey: ["my-work-invites"] });
    };

    socket.on("presence:update", onPresenceUpdate);
    socket.on("typing:update", onTypingUpdate);
    socket.on("message:new", onMessageNew);
    socket.on("request:new", onRequestNew);
    socket.on("request:updated", onRequestUpdated);
    socket.on("messages:read", onMessagesRead);
    socket.on("agreement:updated", onWorkflowStateUpdated);
    socket.on("payment:updated", onWorkflowStateUpdated);
    socket.on("project:updated", onWorkflowStateUpdated);
    socket.on("invite:new", onInviteNew);

    return () => {
      socket.off("presence:update", onPresenceUpdate);
      socket.off("typing:update", onTypingUpdate);
      socket.off("message:new", onMessageNew);
      socket.off("request:new", onRequestNew);
      socket.off("request:updated", onRequestUpdated);
      socket.off("messages:read", onMessagesRead);
      socket.off("agreement:updated", onWorkflowStateUpdated);
      socket.off("payment:updated", onWorkflowStateUpdated);
      socket.off("project:updated", onWorkflowStateUpdated);
      socket.off("invite:new", onInviteNew);
    };
  }, [enabled, queryClient, setPresence, setTyping]);
}
