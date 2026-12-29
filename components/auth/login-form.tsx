"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Building2, Loader2, Mail, ShieldCheck, UserCircle2 } from "lucide-react";
import { toast } from "sonner";
import { ApiRequestError, type UserRole } from "@/lib/api";
import {
  useCurrentUserQuery,
  useRequestLoginOtpMutation,
  useVerifyLoginOtpMutation,
} from "@/hooks/use-auth";
import { useAuthStore } from "@/stores/auth-store";
import { OtpInput } from "@/components/forms/otp-input";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

function dashboardPathForRole(role: UserRole): string {
  return role === "business" ? "/dashboard/business" : "/dashboard/creator";
}

interface LoginFormProps {
  embedded?: boolean;
  role?: UserRole;
  onSwitchToRegister?: () => void;
}

export function LoginForm({
  embedded = false,
  role,
  onSwitchToRegister,
}: LoginFormProps) {
  const router = useRouter();
  const { data: currentUser, isLoading: checkingSession } = useCurrentUserQuery();

  const {
    loginStep,
    loginEmail,
    loginOtpCode,
    loginResendTimer,
    availableRoles,
    selectedRole,
    loginError,
    setLoginStep,
    setLoginEmail,
    setLoginOtpCode,
    setLoginResendTimer,
    tickLoginResendTimer,
    setAvailableRoles,
    setSelectedRole,
    setLoginError,
  } = useAuthStore();

  const requestOtpMutation = useRequestLoginOtpMutation();
  const verifyOtpMutation = useVerifyLoginOtpMutation();

  useEffect(() => {
    if (currentUser) {
      router.replace(dashboardPathForRole(currentUser.role));
    }
  }, [currentUser, router]);

  const isCooldownActive = loginResendTimer > 0;
  useEffect(() => {
    if (!isCooldownActive) return;
    const timer = setInterval(() => {
      tickLoginResendTimer();
    }, 1000);
    return () => clearInterval(timer);
  }, [isCooldownActive, tickLoginResendTimer]);

  const handleRequestOtp = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setLoginError("");

    const trimmedEmail = loginEmail.trim().toLowerCase();
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setLoginError("Please enter a valid email address.");
      return;
    }

    try {
      const res = await requestOtpMutation.mutateAsync({ email: trimmedEmail });
      setAvailableRoles(res.availableRoles);
      setLoginOtpCode("");
      setLoginResendTimer(60);
      setLoginStep(2);
      toast.success("Verification code sent to your email.");
    } catch (err) {
      const message =
        err instanceof ApiRequestError
          ? err.message
          : "Could not send login code. Please try again.";
      setLoginError(message);
      toast.error(message);
    }
  };

  const handleVerifyOtp = async (code: string) => {
    setLoginError("");
    try {
      const res = await verifyOtpMutation.mutateAsync({
        email: loginEmail.trim().toLowerCase(),
        otpCode: code,
        role: selectedRole ?? role,
      });
      toast.success(`Welcome back, ${res.user.name}!`);
      router.replace(dashboardPathForRole(res.user.role));
    } catch (err) {
      const message =
        err instanceof ApiRequestError
          ? err.message
          : "Invalid or expired code.";
      setLoginError(message);
      toast.error(message);
    }
  };

  const wrapperClass = embedded
    ? "w-full py-2"
    : "w-full max-w-md mx-auto rounded-3xl border border-border/70 bg-card/85 backdrop-blur-2xl p-6 sm:p-8 shadow-2xl";

  if (checkingSession || currentUser) {
    return (
      <div className={cn(wrapperClass, "flex flex-col items-center justify-center min-h-[260px]")}>
        <Loader2 className="w-6 h-6 animate-spin text-muted-foreground mb-3" />
        <p className="text-sm text-muted-foreground">
          {currentUser ? "Redirecting to your dashboard..." : "Checking your session..."}
        </p>
      </div>
    );
  }

  return (
    <div className={wrapperClass}>
      <div className="text-center mb-6">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted/60 px-3 py-1 text-xs font-medium text-muted-foreground mb-3">
          <ShieldCheck className="w-3.5 h-3.5" />
          Passwordless Access
        </div>
        <h2 className="font-heading font-semibold text-2xl tracking-tight text-foreground">
          {loginStep === 1
            ? role === "creator"
              ? "Creator Login"
              : role === "business"
                ? "Business Login"
                : "Welcome back"
            : "Enter verification code"}
        </h2>
        <p className="text-sm text-muted-foreground mt-1">
          {loginStep === 1
            ? role === "creator"
              ? "Sign in with your registered creator email."
              : role === "business"
                ? "Sign in with your registered business email."
                : "Sign in with the email you registered with."
            : `We sent a 6-digit code to ${loginEmail.trim().toLowerCase()}`}
        </p>
      </div>

      {loginError && (
        <div
          role="alert"
          className="mb-4 rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive text-center"
        >
          {loginError}
        </div>
      )}

      {loginStep === 1 ? (
        <form onSubmit={handleRequestOtp} className="space-y-4">
          <div>
            <Label htmlFor="login-email">Registered Email</Label>
            <div className="relative mt-1.5">
              <Mail className="w-4 h-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <Input
                id="login-email"
                type="email"
                autoComplete="email"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="you@company.com"
                className="pl-10 h-11 rounded-xl"
                disabled={requestOtpMutation.isPending}
              />
            </div>
          </div>

          <Button
            type="submit"
            disabled={requestOtpMutation.isPending}
            className="w-full h-11 rounded-xl font-semibold cursor-pointer"
          >
            {requestOtpMutation.isPending ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Sending code...
              </>
            ) : (
              "Continue with Email OTP"
            )}
          </Button>

          {onSwitchToRegister && (
            <p className="text-center text-xs text-muted-foreground pt-1">
              Not registered yet?{" "}
              <button
                type="button"
                onClick={onSwitchToRegister}
                className="text-foreground font-medium underline underline-offset-4 hover:opacity-80 cursor-pointer"
              >
                Create an account
              </button>
            </p>
          )}
        </form>
      ) : (
        <div className="space-y-5">
          {availableRoles.length > 1 && (
            <div className="space-y-2">
              <Label className="text-xs text-muted-foreground">
                Select workspace
              </Label>
              <div className="grid grid-cols-2 gap-2">
                {(["business", "creator"] as const).map((role) => (
                  <button
                    key={role}
                    type="button"
                    onClick={() => setSelectedRole(role)}
                    className={`min-h-[44px] flex items-center justify-center gap-2 rounded-xl border text-sm font-medium transition-all cursor-pointer ${
                      selectedRole === role
                        ? "border-foreground bg-foreground text-background shadow-sm"
                        : "border-border bg-background hover:bg-muted text-foreground"
                    }`}
                  >
                    {role === "business" ? (
                      <Building2 className="w-4 h-4" />
                    ) : (
                      <UserCircle2 className="w-4 h-4" />
                    )}
                    {role === "business" ? "Business" : "Creator"}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="flex flex-col items-center gap-3">
            <Label htmlFor="login-otp" className="sr-only">
              6-digit Verification Code
            </Label>
            <OtpInput
              value={loginOtpCode}
              onChange={(val) => {
                setLoginOtpCode(val);
                const clean = val.replace(/\s/g, "");
                if (clean.length === 6) {
                  void handleVerifyOtp(clean);
                }
              }}
              disabled={verifyOtpMutation.isPending}
            />

            {verifyOtpMutation.isPending && (
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Signing you in...</span>
              </div>
            )}
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-border/60 text-sm">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => {
                setLoginStep(1);
                setLoginOtpCode("");
                setLoginError("");
              }}
              disabled={verifyOtpMutation.isPending}
              className="min-h-[44px] cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 mr-1.5" />
              Change email
            </Button>

            {loginResendTimer > 0 ? (
              <span className="text-xs text-muted-foreground">
                Resend in {loginResendTimer}s
              </span>
            ) : (
              <button
                type="button"
                onClick={() => void handleRequestOtp()}
                disabled={requestOtpMutation.isPending || verifyOtpMutation.isPending}
                className="min-h-[44px] px-2 text-xs font-medium text-foreground underline underline-offset-4 hover:opacity-80 cursor-pointer disabled:opacity-50"
              >
                Resend code
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
