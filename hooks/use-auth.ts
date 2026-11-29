"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  fetchCurrentUser,
  logoutUser,
  requestLoginOtp,
  verifyLoginOtp,
} from "@/lib/api";
import { useAuthStore } from "@/stores/auth-store";

export const AUTH_ME_QUERY_KEY = ["auth-me"] as const;

export function useCurrentUserQuery() {
  return useQuery({
    queryKey: AUTH_ME_QUERY_KEY,
    queryFn: fetchCurrentUser,
    staleTime: 5 * 60 * 1000,
    retry: false,
  });
}

export function useRequestLoginOtpMutation() {
  return useMutation({
    mutationFn: requestLoginOtp,
  });
}

export function useVerifyLoginOtpMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: verifyLoginOtp,
    onSuccess: (data) => {
      queryClient.setQueryData(AUTH_ME_QUERY_KEY, data.user);
    },
  });
}

export function useLogoutMutation() {
  const queryClient = useQueryClient();
  const setActiveDockTab = useAuthStore((state) => state.setActiveDockTab);
  const resetLoginState = useAuthStore((state) => state.resetLoginState);

  return useMutation({
    mutationFn: logoutUser,
    onSuccess: () => {
      queryClient.setQueryData(AUTH_ME_QUERY_KEY, null);
      setActiveDockTab("home");
      resetLoginState();
    },
  });
}
