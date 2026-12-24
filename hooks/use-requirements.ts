"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createRequirement,
  discoverRequirements,
  fetchMyRequirements,
  submitWorkRequest,
  updateRequirement,
} from "@/lib/api";
import { CONVERSATIONS_QUERY_KEY } from "@/hooks/use-chat";

export const MY_REQUIREMENTS_QUERY_KEY = ["my-requirements"] as const;
export const DISCOVER_REQUIREMENTS_QUERY_KEY = ["discover-requirements"] as const;

export function useMyRequirementsQuery() {
  return useQuery({
    queryKey: MY_REQUIREMENTS_QUERY_KEY,
    queryFn: fetchMyRequirements,
  });
}

export function useCreateRequirementMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createRequirement,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: MY_REQUIREMENTS_QUERY_KEY });
    },
  });
}

export function useUpdateRequirementMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: string;
      payload: Record<string, unknown>;
    }) => updateRequirement(id, payload),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: MY_REQUIREMENTS_QUERY_KEY });
    },
  });
}

export function useDiscoverRequirementsQuery(filters: {
  q?: string;
  category?: string;
  experienceLevel?: string;
}) {
  return useQuery({
    queryKey: [DISCOVER_REQUIREMENTS_QUERY_KEY[0], filters],
    queryFn: () => discoverRequirements(filters),
  });
}

export function useSubmitWorkRequestMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      requirementId,
      payload,
    }: {
      requirementId: string;
      payload: {
        proposalMessage: string;
        proposedPrice: string;
        deliveryTimeline: string;
      };
    }) => submitWorkRequest(requirementId, payload),
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: [DISCOVER_REQUIREMENTS_QUERY_KEY[0]],
      });
      void queryClient.invalidateQueries({ queryKey: ["my-work-invites"] });
      void queryClient.invalidateQueries({ queryKey: CONVERSATIONS_QUERY_KEY });
    },
  });
}
