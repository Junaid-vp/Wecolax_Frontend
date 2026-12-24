"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  discoverProfessionals,
  fetchCreatorReviews,
  fetchMyWorkInvites,
  inviteCreatorToRequirement,
  submitProjectReview,
} from "@/lib/api";
import { projectDetailKey, PROJECTS_QUERY_KEY } from "@/hooks/use-projects";

export const MY_WORK_INVITES_QUERY_KEY = ["my-work-invites"] as const;

export function useMyWorkInvitesQuery(enabled = true) {
  return useQuery({
    queryKey: MY_WORK_INVITES_QUERY_KEY,
    queryFn: fetchMyWorkInvites,
    enabled,
  });
}

export function useProfessionalsQuery(filters: {
  q?: string;
  category?: string;
  experienceLevel?: string;
  availability?: string;
}) {
  return useQuery({
    queryKey: ["professionals", filters],
    queryFn: () => discoverProfessionals(filters),
  });
}

export function useInviteCreatorMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: inviteCreatorToRequirement,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["professionals"] });
    },
  });
}

export function useCreatorReviewsQuery(creatorId: string | null) {
  return useQuery({
    queryKey: ["creator-reviews", creatorId],
    queryFn: () => fetchCreatorReviews(creatorId!),
    enabled: Boolean(creatorId),
  });
}

export function useSubmitProjectReviewMutation(projectId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: {
      rating: number;
      qualityRating?: number;
      communicationRating?: number;
      timelinessRating?: number;
      comment: string;
    }) => submitProjectReview(projectId, payload),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: PROJECTS_QUERY_KEY });
      void queryClient.invalidateQueries({ queryKey: projectDetailKey(projectId) });
      void queryClient.invalidateQueries({ queryKey: ["professionals"] });
      void queryClient.invalidateQueries({ queryKey: ["creator-showcase"] });
      void queryClient.invalidateQueries({ queryKey: ["creator-reviews"] });
    },
  });
}
