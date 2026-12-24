"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  approveProjectDelivery,
  cancelAgreementById,
  completeDemoPayment,
  createPaymentOrder,
  createWorkOnAgreement,
  creatorAcceptWorkStart,
  fetchConversationAgreement,
  fetchProjectById,
  fetchProjects,
  fetchProjectTerms,
  fetchCreatorPayoutSummary,
  fetchDashboardSummary,
  openProtectedReviewViewer,
  raiseProjectDispute,
  releaseProjectPayout,
  renewDeliverableReviewWindow,
  requestProjectRevision,
  setupCreatorPayoutAccount,
  submitProjectDeliverable,
  verifyRazorpayPayment,
} from "@/lib/api";
import { CONVERSATIONS_QUERY_KEY, conversationMessagesKey } from "@/hooks/use-chat";

export const PROJECTS_QUERY_KEY = ["projects"] as const;

export function projectDetailKey(projectId: string) {
  return ["project-detail", projectId] as const;
}

export function conversationAgreementKey(conversationId: string) {
  return ["conversation-agreement", conversationId] as const;
}

export function useProjectTermsQuery(enabled = true) {
  return useQuery({
    queryKey: ["project-terms"],
    queryFn: fetchProjectTerms,
    enabled,
    staleTime: 5 * 60 * 1000,
  });
}

export function useConversationAgreementQuery(conversationId: string | null) {
  return useQuery({
    queryKey: conversationAgreementKey(conversationId || "none"),
    queryFn: () => fetchConversationAgreement(conversationId!),
    enabled: Boolean(conversationId),
  });
}

export function useProjectsQuery(enabled = true) {
  return useQuery({
    queryKey: PROJECTS_QUERY_KEY,
    queryFn: fetchProjects,
    enabled,
  });
}

export function useProjectDetailQuery(projectId: string | null) {
  return useQuery({
    queryKey: projectDetailKey(projectId || "none"),
    queryFn: () => fetchProjectById(projectId!),
    enabled: Boolean(projectId),
  });
}

export function useCreateAgreementMutation(conversationId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createWorkOnAgreement,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: CONVERSATIONS_QUERY_KEY });
      void queryClient.invalidateQueries({
        queryKey: conversationMessagesKey(conversationId),
      });
      void queryClient.invalidateQueries({
        queryKey: conversationAgreementKey(conversationId),
      });
    },
  });
}

export function useCancelAgreementMutation(conversationId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ agreementId, reason }: { agreementId: string; reason: string }) =>
      cancelAgreementById(agreementId, reason),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: CONVERSATIONS_QUERY_KEY });
      void queryClient.invalidateQueries({
        queryKey: conversationMessagesKey(conversationId),
      });
      void queryClient.invalidateQueries({
        queryKey: conversationAgreementKey(conversationId),
      });
    },
  });
}

export function useCreatorAcceptAgreementMutation(conversationId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: creatorAcceptWorkStart,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: CONVERSATIONS_QUERY_KEY });
      void queryClient.invalidateQueries({ queryKey: PROJECTS_QUERY_KEY });
      void queryClient.invalidateQueries({
        queryKey: conversationMessagesKey(conversationId),
      });
      void queryClient.invalidateQueries({
        queryKey: conversationAgreementKey(conversationId),
      });
    },
  });
}

export function useCreatePaymentOrderMutation() {
  return useMutation({
    mutationFn: createPaymentOrder,
  });
}

export function useVerifyRazorpayPaymentMutation(conversationId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: verifyRazorpayPayment,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: CONVERSATIONS_QUERY_KEY });
      void queryClient.invalidateQueries({
        queryKey: conversationMessagesKey(conversationId),
      });
      void queryClient.invalidateQueries({
        queryKey: conversationAgreementKey(conversationId),
      });
    },
  });
}

export function useDemoCompletePaymentMutation(conversationId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: completeDemoPayment,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: CONVERSATIONS_QUERY_KEY });
      void queryClient.invalidateQueries({
        queryKey: conversationMessagesKey(conversationId),
      });
      void queryClient.invalidateQueries({
        queryKey: conversationAgreementKey(conversationId),
      });
    },
  });
}

export function useSubmitDeliverableMutation(
  projectId: string,
  conversationId?: string
) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: {
      deliveryNote: string;
      links: Array<{ label: string; url: string }>;
      files: File[];
    }) => submitProjectDeliverable(projectId, payload),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: PROJECTS_QUERY_KEY });
      void queryClient.invalidateQueries({ queryKey: projectDetailKey(projectId) });
      void queryClient.invalidateQueries({ queryKey: CONVERSATIONS_QUERY_KEY });
      if (conversationId) {
        void queryClient.invalidateQueries({
          queryKey: conversationMessagesKey(conversationId),
        });
        void queryClient.invalidateQueries({
          queryKey: conversationAgreementKey(conversationId),
        });
      }
    },
  });
}

export function useOpenReviewViewerMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: openProtectedReviewViewer,
    onSuccess: (data) => {
      void queryClient.invalidateQueries({
        queryKey: projectDetailKey(data.projectId),
      });
      void queryClient.invalidateQueries({ queryKey: PROJECTS_QUERY_KEY });
    },
  });
}

export function useRenewReviewLinkMutation(projectId: string, conversationId?: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => renewDeliverableReviewWindow(projectId),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: PROJECTS_QUERY_KEY });
      void queryClient.invalidateQueries({ queryKey: projectDetailKey(projectId) });
      if (conversationId) {
        void queryClient.invalidateQueries({
          queryKey: conversationMessagesKey(conversationId),
        });
      }
    },
  });
}

export function useRequestRevisionMutation(projectId: string, conversationId?: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (instructions: string) => requestProjectRevision(projectId, instructions),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: PROJECTS_QUERY_KEY });
      void queryClient.invalidateQueries({ queryKey: projectDetailKey(projectId) });
      void queryClient.invalidateQueries({ queryKey: CONVERSATIONS_QUERY_KEY });
      if (conversationId) {
        void queryClient.invalidateQueries({
          queryKey: conversationMessagesKey(conversationId),
        });
        void queryClient.invalidateQueries({
          queryKey: conversationAgreementKey(conversationId),
        });
      }
    },
  });
}

export function useApproveProjectMutation(projectId: string, conversationId?: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (feedback?: string) => approveProjectDelivery(projectId, feedback),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: PROJECTS_QUERY_KEY });
      void queryClient.invalidateQueries({ queryKey: projectDetailKey(projectId) });
      void queryClient.invalidateQueries({ queryKey: CONVERSATIONS_QUERY_KEY });
      if (conversationId) {
        void queryClient.invalidateQueries({
          queryKey: conversationMessagesKey(conversationId),
        });
        void queryClient.invalidateQueries({
          queryKey: conversationAgreementKey(conversationId),
        });
      }
    },
  });
}

export function useRaiseDisputeMutation(projectId: string, conversationId?: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: { reason: string; evidenceNotes: string }) =>
      raiseProjectDispute(projectId, payload),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: PROJECTS_QUERY_KEY });
      void queryClient.invalidateQueries({ queryKey: projectDetailKey(projectId) });
      void queryClient.invalidateQueries({ queryKey: CONVERSATIONS_QUERY_KEY });
      if (conversationId) {
        void queryClient.invalidateQueries({
          queryKey: conversationMessagesKey(conversationId),
        });
        void queryClient.invalidateQueries({
          queryKey: conversationAgreementKey(conversationId),
        });
      }
    },
  });
}

export function useCreatorPayoutQuery(enabled = true) {
  return useQuery({
    queryKey: ["creator-payout"],
    queryFn: fetchCreatorPayoutSummary,
    enabled,
  });
}

export function useDashboardSummaryQuery(enabled = true) {
  return useQuery({
    queryKey: ["dashboard-summary"],
    queryFn: fetchDashboardSummary,
    enabled,
  });
}

export function useSetupCreatorPayoutMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: setupCreatorPayoutAccount,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["creator-payout"] });
    },
  });
}

export function useReleaseProjectPayoutMutation(
  projectId: string,
  conversationId?: string
) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => releaseProjectPayout(projectId),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: PROJECTS_QUERY_KEY });
      void queryClient.invalidateQueries({ queryKey: projectDetailKey(projectId) });
      void queryClient.invalidateQueries({ queryKey: CONVERSATIONS_QUERY_KEY });
      if (conversationId) {
        void queryClient.invalidateQueries({
          queryKey: conversationMessagesKey(conversationId),
        });
      }
    },
  });
}
