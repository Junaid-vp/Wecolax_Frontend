import { create } from "zustand";
import type { UserRole } from "@/lib/api";

export type DockTabId =
  | "home"
  | "requirements"
  | "professionals"
  | "discover"
  | "projects"
  | "messages"
  | "earnings"
  | "profile";

interface AuthStore {
  loginStep: 1 | 2;
  loginEmail: string;
  loginOtpCode: string;
  loginResendTimer: number;
  availableRoles: UserRole[];
  selectedRole: UserRole | undefined;
  loginError: string;

  activeDockTab: DockTabId;

  setLoginStep: (step: 1 | 2) => void;
  setLoginEmail: (email: string) => void;
  setLoginOtpCode: (code: string) => void;
  setLoginResendTimer: (seconds: number) => void;
  tickLoginResendTimer: () => void;
  setAvailableRoles: (roles: UserRole[]) => void;
  setSelectedRole: (role: UserRole | undefined) => void;
  setLoginError: (error: string) => void;
  resetLoginState: () => void;
  setActiveDockTab: (tab: DockTabId) => void;
}

export const useAuthStore = create<AuthStore>((set) => ({
  loginStep: 1,
  loginEmail: "",
  loginOtpCode: "",
  loginResendTimer: 0,
  availableRoles: [],
  selectedRole: undefined,
  loginError: "",

  activeDockTab: "home",

  setLoginStep: (loginStep) => set({ loginStep }),
  setLoginEmail: (loginEmail) => set({ loginEmail, loginError: "" }),
  setLoginOtpCode: (loginOtpCode) => set({ loginOtpCode, loginError: "" }),
  setLoginResendTimer: (loginResendTimer) => set({ loginResendTimer }),
  tickLoginResendTimer: () =>
    set((state) => ({
      loginResendTimer: Math.max(0, state.loginResendTimer - 1),
    })),
  setAvailableRoles: (availableRoles) =>
    set({
      availableRoles,
      selectedRole: availableRoles[0],
    }),
  setSelectedRole: (selectedRole) => set({ selectedRole }),
  setLoginError: (loginError) => set({ loginError }),
  resetLoginState: () =>
    set({
      loginStep: 1,
      loginOtpCode: "",
      loginResendTimer: 0,
      availableRoles: [],
      selectedRole: undefined,
      loginError: "",
    }),
  setActiveDockTab: (activeDockTab) => set({ activeDockTab }),
}));
