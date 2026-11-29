"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { creatorRegistrationSchema } from "@/lib/schemas";
import { CREATOR_CONTENT_TYPES } from "@/lib/constants";
import { useRegistrationStore } from "@/stores/registration-store";
import {
  handleRegistrationError,
  useRegisterCreatorMutation,
  useSendOtpMutation,
} from "@/hooks/use-registration";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { OtpInput } from "@/components/forms/otp-input";
import { SuccessScreen } from "@/components/forms/success-screen";
import { LocationPicker } from "@/components/forms/location-picker";
import { toast } from "sonner";
import { ChevronRight, ChevronLeft, Loader2 } from "lucide-react";
import { Turnstile } from "@marsidev/react-turnstile";

const STEP_CAPTIONS = {
  1: { title: "Welcome to WeColax", subtitle: "We're thrilled to have you. Let's start with your basic details." },
  2: { title: "Showcase Your Craft", subtitle: "Tell us about your unique style and what you love to create." },
  3: { title: "Connect With Us", subtitle: "Where are you based, and how can we reach you with opportunities?" },
  4: { title: "How Can We Help?", subtitle: "We're here for you. Share your biggest struggles so we can solve them." },
  5: { title: "Verify Your Email", subtitle: "Almost there! Enter the 6-digit code we just sent you." },
};

export function CreatorForm({ onSwitchToLogin }: { onSwitchToLogin?: () => void } = {}) {
  const router = useRouter();
  const [isFlipping, setIsFlipping] = useState(false);

  const {
    step,
    formData,
    errors,
    resendTimer,
    submitted,
    globalError,
    turnstileToken,
    otpCode,
  } = useRegistrationStore((state) => state.creator);

  const setFlowStep = useRegistrationStore((state) => state.setFlowStep);
  const updateFlowField = useRegistrationStore((state) => state.updateFlowField);
  const toggleFlowCheckbox = useRegistrationStore((state) => state.toggleFlowCheckbox);
  const setFlowErrors = useRegistrationStore((state) => state.setFlowErrors);
  const setFlowGlobalError = useRegistrationStore((state) => state.setFlowGlobalError);
  const setFlowOtpCode = useRegistrationStore((state) => state.setFlowOtpCode);
  const setFlowResendTimer = useRegistrationStore((state) => state.setFlowResendTimer);
  const tickFlowResendTimer = useRegistrationStore((state) => state.tickFlowResendTimer);
  const setFlowTurnstileToken = useRegistrationStore((state) => state.setFlowTurnstileToken);
  const setFlowSubmitted = useRegistrationStore((state) => state.setFlowSubmitted);
  const resetFlow = useRegistrationStore((state) => state.resetFlow);

  const sendOtpMutation = useSendOtpMutation();
  const registerMutation = useRegisterCreatorMutation();
  const submitting = sendOtpMutation.isPending || registerMutation.isPending;

  const isResendCooldownActive = resendTimer > 0;
  useEffect(() => {
    if (!isResendCooldownActive) return;
    const interval = setInterval(() => {
      tickFlowResendTimer("creator");
    }, 1000);
    return () => clearInterval(interval);
  }, [isResendCooldownActive, tickFlowResendTimer]);

  const updateField = (field: string, value: string | string[]) => {
    updateFlowField("creator", field, value);
  };

  const toggleCheckbox = (value: string) => {
    toggleFlowCheckbox("creator", "createsContent", value);
  };

  const setErrors = (nextErrors: Record<string, string[]>) => {
    setFlowErrors("creator", nextErrors);
  };

  const setGlobalError = (message: string) => {
    setFlowGlobalError("creator", message);
  };

  const setOtpCode = (code: string) => {
    setFlowOtpCode("creator", code);
  };

  const setTurnstileToken = (token: string | null) => {
    setFlowTurnstileToken("creator", token);
  };

  const validateStep = () => {
    let isValid = true;
    const newErrors: Record<string, string[]> = {};

    if (step === 1) {
      if (!formData.fullName.trim()) {
        newErrors.fullName = ["Full name is required"];
        isValid = false;
      }
      if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        newErrors.email = ["Valid email is required"];
        isValid = false;
      }
    } else if (step === 2) {
      if (!formData.instagramOrPortfolio.trim()) {
        newErrors.instagramOrPortfolio = ["Link is required"];
        isValid = false;
      }
      if (formData.createsContent.length === 0) {
        newErrors.createsContent = ["Select at least one content type"];
        isValid = false;
      }
      if (formData.createsContent.includes("Other") && !formData.createsContentOther.trim()) {
        newErrors.createsContentOther = ["Please specify"];
        isValid = false;
      }
    } else if (step === 3) {
      if (!formData.country) {
        newErrors.country = ["Country is required"];
        isValid = false;
      }
      if (!formData.state) {
        newErrors.state = ["State is required"];
        isValid = false;
      }
      if (!formData.city) {
        newErrors.city = ["City is required"];
        isValid = false;
      }
    }

    if (!isValid) {
      setErrors(newErrors);
      toast.error("Please fill out the required fields.", {
        position: "bottom-center",
        className: "text-sm",
      });
    }

    return isValid;
  };

  const handleNext = () => {
    if (validateStep()) {
      triggerFlip(() => setFlowStep("creator", step + 1));
    }
  };

  const handleBack = () => {
    triggerFlip(() => setFlowStep("creator", step - 1));
  };

  const triggerFlip = (action: () => void) => {
    setIsFlipping(true);
    setTimeout(() => {
      action();
      setIsFlipping(false);
    }, 250);
  };

  const handleSendOtp = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setGlobalError("");

    const parsed = creatorRegistrationSchema.safeParse(formData);
    if (!parsed.success) {
      toast.error("Please check the form for errors.", { position: "bottom-center" });
      return;
    }

    try {
      await sendOtpMutation.mutateAsync({
        email: formData.email,
        turnstileToken,
      });

      toast.success(step === 5 ? "New verification code sent!" : "Verification code sent!");
      setFlowResendTimer("creator", 60);
      setOtpCode("");
      if (step !== 5) {
        triggerFlip(() => setFlowStep("creator", 5));
      }
    } catch (error) {
      handleRegistrationError(error, setErrors, setGlobalError, "Failed to send OTP.");
    }
  };

  const handleVerifyAndSubmit = async (code: string) => {
    setGlobalError("");

    try {
      await registerMutation.mutateAsync({
        ...formData,
        otpCode: code,
      });
      setFlowSubmitted("creator", true);
    } catch (error) {
      handleRegistrationError(error, setErrors, setGlobalError, "Verification failed.");
    }
  };

  if (submitted) {
    return (
      <SuccessScreen
        type="creator"
        onReset={() => router.push("/")}
        onRegisterAgain={() => {
          resetFlow("creator");
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
      />
    );
  }

  const { title, subtitle } = STEP_CAPTIONS[step as keyof typeof STEP_CAPTIONS];

  return (
    <div className="w-full">
      {/* Step Header */}
      <div className="mb-4 sm:mb-6 text-center">
        <h3 className="font-heading font-semibold text-2xl tracking-tight text-foreground">{title}</h3>
        <p className="text-sm text-muted-foreground mt-1">{subtitle}</p>
      </div>

      {/* Progress Bar */}
      <div className="w-full h-1.5 bg-muted rounded-full mb-4 sm:mb-8 overflow-hidden">
        <div 
          className="h-full bg-primary transition-all duration-500 ease-out" 
          style={{ width: `${(step / 5) * 100}%` }}
        />
      </div>

      {/* Flip Container */}
      <div className="relative [perspective:1000px]">
        <div 
          className={`transition-all duration-250 ease-in-out [transform-style:preserve-3d] ${
            isFlipping ? "opacity-0 [transform:rotateY(-90deg)_scale(0.95)]" : "opacity-100 [transform:rotateY(0deg)_scale(1)]"
          }`}
        >
          <form onSubmit={step === 4 ? handleSendOtp : (e) => e.preventDefault()} className="space-y-4">
            
            {globalError && (
              <div className="p-3 bg-destructive/10 text-destructive text-sm rounded-md mb-4 border border-destructive/20 text-center">
                {globalError}
              </div>
            )}

            {/* STEP 1 */}
            {step === 1 && (
              <div className="space-y-4">
                <div>
                  <Label htmlFor="creator-name">Full Name <span className="text-destructive">*</span></Label>
                  <Input
                    id="creator-name"
                    value={formData.fullName}
                    onChange={(e) => updateField("fullName", e.target.value)}
                    placeholder="Your full name"
                    className="mt-1"
                  />
                  {errors.fullName && <p className="text-xs text-destructive mt-1">{errors.fullName[0]}</p>}
                </div>
                <div>
                  <Label htmlFor="creator-email">Email <span className="text-destructive">*</span></Label>
                  <Input
                    id="creator-email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => updateField("email", e.target.value)}
                    placeholder="you@example.com"
                    className="mt-1"
                  />
                  <p className="text-xs text-muted-foreground">
                    We'll send a 6-digit verification code to this email.
                  </p>
                  {errors.email && <p className="text-xs text-destructive mt-1">{errors.email[0]}</p>}
                </div>
              </div>
            )}

            {/* STEP 2 */}
            {step === 2 && (
              <div className="space-y-4">
                <div>
                  <Label htmlFor="creator-insta">Instagram / Portfolio <span className="text-destructive">*</span></Label>
                  <Input
                    id="creator-insta"
                    value={formData.instagramOrPortfolio}
                    onChange={(e) => updateField("instagramOrPortfolio", e.target.value)}
                    placeholder="@handle or https://..."
                    className="mt-1"
                  />
                  {errors.instagramOrPortfolio && <p className="text-xs text-destructive mt-1">{errors.instagramOrPortfolio[0]}</p>}
                </div>
                <div>
                  <Label>What do you create? <span className="text-destructive">*</span></Label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mt-2">
                    {CREATOR_CONTENT_TYPES.map((type) => (
                      <label key={type} className="flex items-center gap-2 text-xs p-2 rounded-md border border-border hover:bg-muted cursor-pointer transition-colors">
                        <Checkbox checked={formData.createsContent.includes(type)} onCheckedChange={() => toggleCheckbox(type)} />
                        {type}
                      </label>
                    ))}
                  </div>
                  {formData.createsContent.includes("Other") && (
                    <Input
                      value={formData.createsContentOther}
                      onChange={(e) => updateField("createsContentOther", e.target.value)}
                      placeholder="Specify content type"
                      className="mt-2"
                    />
                  )}
                  {errors.createsContent && <p className="text-xs text-destructive mt-1">{errors.createsContent[0]}</p>}
                  {errors.createsContentOther && <p className="text-xs text-destructive mt-1">{errors.createsContentOther[0]}</p>}
                </div>
              </div>
            )}

            {/* STEP 3 */}
            {step === 3 && (
              <div className="space-y-4">
                <LocationPicker
                  country={formData.country}
                  state={formData.state}
                  city={formData.city}
                  onUpdate={updateField}
                  errors={errors}
                />
                <div>
                  <Label htmlFor="creator-phone">WhatsApp / Mobile <span className="text-muted-foreground font-normal">(Optional)</span></Label>
                  <Input
                    id="creator-phone"
                    type="tel"
                    value={formData.whatsapp}
                    onChange={(e) => updateField("whatsapp", e.target.value)}
                    placeholder="+91 98765 43210"
                    className="mt-1"
                  />
                  {errors.whatsapp && <p className="text-xs text-destructive mt-1">{errors.whatsapp[0]}</p>}
                </div>
              </div>
            )}

            {/* STEP 4 */}
            {step === 4 && (
              <div className="space-y-4">
                <div>
                  <Label htmlFor="creator-feedback">What would you like us to solve for you? <span className="text-muted-foreground font-normal">(Optional)</span></Label>
                  <Textarea
                    id="creator-feedback"
                    value={formData.feedback}
                    onChange={(e) => updateField("feedback", e.target.value)}
                    placeholder="Any struggles finding clients or pricing your work?"
                    className="mt-1 h-24 resize-none"
                  />
                  {errors.feedback && <p className="text-xs text-destructive mt-1">{errors.feedback[0]}</p>}
                </div>
                
                <div className="flex justify-center mt-6">
                  <Turnstile 
                    siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY!} 
                    onSuccess={(token) => setTurnstileToken(token)}
                  />
                </div>
              </div>
            )}

            {/* STEP 5 (OTP) */}
            {step === 5 && (
              <div className="space-y-4 text-center">
                <p className="text-sm text-muted-foreground mb-4">
                  We've sent a 6-digit code to <strong>{formData.email}</strong>.
                </p>
                <div className="flex flex-col items-center gap-4">
                  <Label htmlFor="otp-code">Verification Code</Label>
                  <OtpInput
                    value={otpCode}
                    onChange={(val) => {
                      setOtpCode(val);
                      const cleanVal = val.replace(/\s/g, '');
                      if (cleanVal.length === 6) {
                        handleVerifyAndSubmit(cleanVal);
                      }
                    }}
                    disabled={submitting}
                  />
                  {submitting && (
                    <div className="flex items-center gap-2 text-sm text-primary mt-2 animate-in fade-in zoom-in duration-300">
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span className="font-medium">Verifying code...</span>
                    </div>
                  )}
                </div>

                <div className="mt-4 flex flex-col items-center gap-2 text-sm text-muted-foreground">
                  {resendTimer > 0 ? (
                    <p>Didn't receive the code? Resend in {resendTimer}s</p>
                  ) : (
                    <p>
                      Didn't receive the code?{" "}
                      <button
                        type="button"
                        onClick={() => handleSendOtp()}
                        className="text-foreground underline underline-offset-4 hover:text-foreground/80 font-medium disabled:opacity-50"
                        disabled={submitting}
                      >
                        Resend
                      </button>
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex items-center justify-between mt-4 sm:mt-8 pt-4 border-t border-border/50">
              {step > 1 ? (
                <Button type="button" variant="ghost" onClick={handleBack} disabled={isFlipping || submitting}>
                  <ChevronLeft className="w-4 h-4 mr-2" /> Back
                </Button>
              ) : (
                <div /> // Placeholder for spacing
              )}

              {step < 4 ? (
                <Button type="button" onClick={handleNext} disabled={isFlipping}>
                  Next <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              ) : step === 4 ? (
                <Button type="submit" disabled={submitting || isFlipping || !turnstileToken} className="bg-foreground text-background hover:bg-foreground/90">
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" /> Sending verification code...
                    </>
                  ) : (
                    "Complete Registration"
                  )}
                </Button>
              ) : (
                <div />
              )}
            </div>

            {onSwitchToLogin && (
              <p className="text-center text-xs text-muted-foreground pt-2">
                Already registered?{" "}
                <button
                  type="button"
                  onClick={onSwitchToLogin}
                  className="text-foreground font-medium underline underline-offset-4 hover:opacity-80 cursor-pointer"
                >
                  Login
                </button>
              </p>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}
