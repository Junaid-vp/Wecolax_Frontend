"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  ApiRequestError,
  fetchCommunityStats,
  registerBusiness,
  registerCreator,
  sendOtp,
  type CommunityStats,
} from "@/lib/api";
import { AUTH_ME_QUERY_KEY } from "@/hooks/use-auth";

export const COMMUNITY_STATS_QUERY_KEY = ["community-stats"] as const;

export function useCommunityStatsQuery(initialData: CommunityStats) {
  return useQuery({
    queryKey: COMMUNITY_STATS_QUERY_KEY,
    queryFn: async () => (await fetchCommunityStats()) ?? initialData,
    initialData,
    staleTime: 60 * 1000,
  });
}

export function useSendOtpMutation() {
  return useMutation({
    mutationFn: sendOtp,
  });
}

export function useRegisterBusinessMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: registerBusiness,
    onSuccess: (data) => {
      if (data.user) {
        queryClient.setQueryData(AUTH_ME_QUERY_KEY, data.user);
      }
      void queryClient.invalidateQueries({ queryKey: COMMUNITY_STATS_QUERY_KEY });
    },
  });
}

export function useRegisterCreatorMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: registerCreator,
    onSuccess: (data) => {
      if (data.user) {
        queryClient.setQueryData(AUTH_ME_QUERY_KEY, data.user);
      }
      void queryClient.invalidateQueries({ queryKey: COMMUNITY_STATS_QUERY_KEY });
    },
  });
}

export function handleRegistrationError(
  error: unknown,
  setErrors: (errors: Record<string, string[]>) => void,
  setGlobalError: (message: string) => void,
  fallbackMessage: string
) {
  if (error instanceof ApiRequestError) {
    if (error.fieldErrors) {
      setErrors(error.fieldErrors);
      toast.error("Please fix the highlighted errors.", { position: "bottom-center" });
      return;
    }
    setGlobalError(error.message);
    toast.error(error.message, { position: "bottom-center" });
    return;
  }

  setGlobalError(fallbackMessage);
  toast.error(fallbackMessage, { position: "bottom-center" });
}
