"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createPortfolioItem,
  deletePortfolioItem,
  fetchBusinessProfile,
  fetchCreatorProfile,
  updateBusinessProfile,
  updateCreatorProfile,
  updatePortfolioItem,
} from "@/lib/api";
import { AUTH_ME_QUERY_KEY } from "@/hooks/use-auth";

export const BUSINESS_PROFILE_QUERY_KEY = ["business-profile"] as const;
export const CREATOR_PROFILE_QUERY_KEY = ["creator-profile"] as const;

export function useBusinessProfileQuery() {
  return useQuery({
    queryKey: BUSINESS_PROFILE_QUERY_KEY,
    queryFn: fetchBusinessProfile,
  });
}

export function useUpdateBusinessProfileMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateBusinessProfile,
    onSuccess: (updated) => {
      queryClient.setQueryData(BUSINESS_PROFILE_QUERY_KEY, updated);
      void queryClient.invalidateQueries({ queryKey: AUTH_ME_QUERY_KEY });
    },
  });
}

export function useCreatorProfileQuery() {
  return useQuery({
    queryKey: CREATOR_PROFILE_QUERY_KEY,
    queryFn: fetchCreatorProfile,
  });
}

export function useUpdateCreatorProfileMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateCreatorProfile,
    onSuccess: (updated) => {
      queryClient.setQueryData(CREATOR_PROFILE_QUERY_KEY, updated);
      void queryClient.invalidateQueries({ queryKey: AUTH_ME_QUERY_KEY });
    },
  });
}

export function useCreatePortfolioMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createPortfolioItem,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: CREATOR_PROFILE_QUERY_KEY });
    },
  });
}

export function useUpdatePortfolioMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: string;
      payload: Parameters<typeof updatePortfolioItem>[1];
    }) => updatePortfolioItem(id, payload),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: CREATOR_PROFILE_QUERY_KEY });
    },
  });
}

export function useDeletePortfolioMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deletePortfolioItem,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: CREATOR_PROFILE_QUERY_KEY });
    },
  });
}
