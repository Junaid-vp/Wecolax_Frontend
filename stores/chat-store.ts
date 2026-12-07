import { create } from "zustand";
import type { UserRole } from "@/lib/api";

export interface PresenceState {
  online: boolean;
  lastSeenAt: string | null;
}

interface ChatStore {
  activeConversationId: string | null;
  presenceByUser: Record<string, PresenceState>;
  typingByConversation: Record<string, boolean>;

  setActiveConversationId: (id: string | null) => void;
  setPresence: (role: UserRole, userId: string, state: PresenceState) => void;
  setTyping: (conversationId: string, isTyping: boolean) => void;
  resetChatStore: () => void;
}

export function presenceKey(role: UserRole, userId: string): string {
  return `${role}:${userId}`;
}

export const useChatStore = create<ChatStore>((set) => ({
  activeConversationId: null,
  presenceByUser: {},
  typingByConversation: {},

  setActiveConversationId: (activeConversationId) => set({ activeConversationId }),

  setPresence: (role, userId, presence) =>
    set((state) => ({
      presenceByUser: {
        ...state.presenceByUser,
        [presenceKey(role, userId)]: presence,
      },
    })),

  setTyping: (conversationId, isTyping) =>
    set((state) => ({
      typingByConversation: {
        ...state.typingByConversation,
        [conversationId]: isTyping,
      },
    })),

  resetChatStore: () =>
    set({
      activeConversationId: null,
      presenceByUser: {},
      typingByConversation: {},
    }),
}));
