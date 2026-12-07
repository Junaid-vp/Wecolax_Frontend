"use client";

import { useState } from "react";
import { CheckCircle2, CreditCard, Loader2, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import {
  ApiRequestError,
  type ChatAgreementSummary,
  type ChatConversation,
} from "@/lib/api";
import {
  useCancelAgreementMutation,
  useCreateAgreementMutation,
  useCreatePaymentOrderMutation,
  useCreatorAcceptAgreementMutation,
  useDemoCompletePaymentMutation,
  useProjectTermsQuery,
  useVerifyRazorpayPaymentMutation,
} from "@/hooks/use-projects";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

function extractErrorMessage(err: unknown, fallback: string): string {
  if (err instanceof ApiRequestError) {
    const firstField = err.fieldErrors
      ? Object.values(err.fieldErrors).flat()[0]
      : undefined;
    return firstField || err.message;
  }
  return fallback;
}

export function formatInrFromPaise(paise: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(paise / 100);
}

function parseNumericHint(raw?: string): string {
  if (!raw) return "";
  const digits = raw.replace(/[^0-9]/g, "");
  return digits.length >= 3 ? digits : "";
}

function defaultFutureDateInput(existingIso?: string | null): string {
  const base = existingIso ? new Date(existingIso) : null;
  if (base && !Number.isNaN(base.getTime()) && base.getTime() > Date.now() + 86400000) {
    return base.toISOString().slice(0, 10);
  }
  const sevenDays = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
  return sevenDays.toISOString().slice(0, 10);
}

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => {
      open: () => void;
    };
  }
}

async function loadRazorpayCheckoutScript(): Promise<boolean> {
  if (typeof window === "undefined") return false;
  if (window.Razorpay) return true;
  return new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export function WorkOnAgreementModal({
  open,
  onOpenChange,
  conversation,
  existingAgreement,
  onLockedForPayment,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  conversation: ChatConversation;
  existingAgreement: ChatAgreementSummary | null;
  onLockedForPayment: (agreement: ChatAgreementSummary) => void;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {open && (
        <WorkOnAgreementForm
          key={`${conversation.id}-${existingAgreement?.id ?? "new"}`}
          onOpenChange={onOpenChange}
          conversation={conversation}
          existingAgreement={existingAgreement}
          onLockedForPayment={onLockedForPayment}
        />
      )}
    </Dialog>
  );
}

function WorkOnAgreementForm({
  onOpenChange,
  conversation,
  existingAgreement,
  onLockedForPayment,
}: {
  onOpenChange: (open: boolean) => void;
  conversation: ChatConversation;
  existingAgreement: ChatAgreementSummary | null;
  onLockedForPayment: (agreement: ChatAgreementSummary) => void;
}) {
  const { data: termsPayload } = useProjectTermsQuery(true);
  const createMutation = useCreateAgreementMutation(conversation.id);

  const [title, setTitle] = useState(
    existingAgreement?.title || conversation.requirement.title
  );
  const [deliverables, setDeliverables] = useState(
    existingAgreement?.deliverables ||
      conversation.requirement.deliverables ||
      ""
  );
  const [acceptanceCriteria, setAcceptanceCriteria] = useState(
    existingAgreement?.acceptanceCriteria || ""
  );
  const [amountInr, setAmountInr] = useState(() =>
    existingAgreement
      ? String(Math.round(existingAgreement.agreedAmountPaise / 100))
      : parseNumericHint(conversation.workRequest.proposedPrice) ||
        parseNumericHint(conversation.requirement.budget)
  );
  const [deadline, setDeadline] = useState(() =>
    defaultFutureDateInput(
      existingAgreement?.deadline || conversation.requirement.deadline
    )
  );
  const [revisionsIncluded, setRevisionsIncluded] = useState(
    existingAgreement?.revisionsIncluded ??
      conversation.workRequest.revisionsIncluded ??
      2
  );
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!acceptedTerms) {
      toast.error("Please accept the Business Legal & Protection Terms.");
      return;
    }

    const numericAmount = Number(amountInr);
    if (!Number.isFinite(numericAmount) || numericAmount < 100) {
      toast.error("Please enter an exact agreed price of at least ₹100.");
      return;
    }

    try {
      const isoDeadline = new Date(`${deadline}T23:59:59`).toISOString();
      const locked = await createMutation.mutateAsync({
        conversationId: conversation.id,
        title: title.trim(),
        deliverables: deliverables.trim(),
        acceptanceCriteria: acceptanceCriteria.trim() || undefined,
        agreedAmountInr: numericAmount,
        deadline: isoDeadline,
        revisionsIncluded: Number(revisionsIncluded),
        acceptedTerms: true,
      });
      toast.success("Agreement locked! Proceed with Payment Secured.");
      onOpenChange(false);
      onLockedForPayment(locked);
    } catch (err) {
      toast.error(extractErrorMessage(err, "Could not lock agreement."));
    }
  };

  return (
      <DialogContent className="sm:max-w-2xl max-h-[90dvh] overflow-y-auto p-6">
        <DialogHeader>
          <DialogTitle>/work-on · Lock Project Agreement</DialogTitle>
          <DialogDescription>
            Confirm final deliverables, exact price, deadline, and legal terms before paying into Payment Secured.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 mt-2">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="agr-title">Project Title *</Label>
              <Input
                id="agr-title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="mt-1.5"
                required
              />
            </div>
            <div>
              <Label htmlFor="agr-amount">Agreed Amount (INR ₹) *</Label>
              <Input
                id="agr-amount"
                type="number"
                min={100}
                value={amountInr}
                onChange={(e) => setAmountInr(e.target.value)}
                placeholder="e.g. 15000"
                className="mt-1.5"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="agr-deliverables">Locked Deliverables *</Label>
              <Textarea
                id="agr-deliverables"
                value={deliverables}
                onChange={(e) => setDeliverables(e.target.value)}
                placeholder="Exact items, format, count, or pages..."
                className="mt-1.5 min-h-[88px]"
                required
              />
            </div>
            <div>
              <Label htmlFor="agr-criteria">Quality & Acceptance Specs</Label>
              <Textarea
                id="agr-criteria"
                value={acceptanceCriteria}
                onChange={(e) => setAcceptanceCriteria(e.target.value)}
                placeholder="e.g. 9:16 1080p MP4, mobile responsive checkout, brand colors..."
                className="mt-1.5 min-h-[88px]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="agr-deadline">Final Deadline *</Label>
              <Input
                id="agr-deadline"
                type="date"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                className="mt-1.5"
                required
              />
            </div>
            <div>
              <Label htmlFor="agr-rev">Revisions Included</Label>
              <Input
                id="agr-rev"
                type="number"
                min={0}
                max={10}
                value={revisionsIncluded}
                onChange={(e) => setRevisionsIncluded(Number(e.target.value))}
                className="mt-1.5"
              />
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-muted/40 p-4 space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              <span>
                {termsPayload?.business.title || "Business Legal & Protection Terms"}
              </span>
            </div>
            <div className="max-h-40 overflow-y-auto space-y-2 pr-1 text-xs text-muted-foreground">
              {(termsPayload?.business.clauses ?? []).map((clause) => (
                <div key={clause.heading}>
                  <p className="font-semibold text-foreground">{clause.heading}</p>
                  <p className="mt-0.5 leading-relaxed">{clause.body}</p>
                </div>
              ))}
            </div>
            <label className="flex items-start gap-2.5 pt-2 border-t border-border/70 cursor-pointer text-xs text-foreground">
              <input
                type="checkbox"
                checked={acceptedTerms}
                onChange={(e) => setAcceptedTerms(e.target.checked)}
                className="mt-0.5 rounded border-border"
              />
              <span>
                I understand chat history & this agreement form a permanent audit record, and I agree to fund Payment Secured upfront via Razorpay.
              </span>
            </label>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="rounded-xl cursor-pointer"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={createMutation.isPending || !acceptedTerms}
              className="rounded-xl cursor-pointer"
            >
              {createMutation.isPending && (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              )}
              Approve Terms & Continue to Payment
            </Button>
          </div>
        </form>
      </DialogContent>
  );
}

export function PaymentSecuredModal({
  open,
  onOpenChange,
  agreement,
  conversationId,
  businessEmail,
  businessName,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  agreement: ChatAgreementSummary | null;
  conversationId: string;
  businessEmail?: string;
  businessName?: string;
}) {
  const createOrderMutation = useCreatePaymentOrderMutation();
  const verifyMutation = useVerifyRazorpayPaymentMutation(conversationId);
  const demoCompleteMutation = useDemoCompletePaymentMutation(conversationId);
  const [paying, setPaying] = useState(false);

  if (!agreement) return null;

  const handlePayNow = async () => {
    setPaying(true);
    try {
      const order = await createOrderMutation.mutateAsync(agreement.id);

      if (order.mode === "demo") {
        await demoCompleteMutation.mutateAsync(agreement.id);
        toast.success("Payment Secured (Test Mode)! Creator can now run /work-start.");
        onOpenChange(false);
        return;
      }

      const loaded = await loadRazorpayCheckoutScript();
      if (!loaded || !window.Razorpay || !order.keyId) {
        toast.error("Could not load Razorpay Checkout. Please retry.");
        setPaying(false);
        return;
      }

      const rzp = new window.Razorpay({
        key: order.keyId,
        amount: order.amountPaise,
        currency: order.currency,
        name: "WeColax",
        description: `Payment Secured · ${agreement.title || "Project Agreement"}`,
        order_id: order.orderId,
        prefill: {
          name: businessName || "",
          email: businessEmail || "",
        },
        handler: async (response: {
          razorpay_order_id: string;
          razorpay_payment_id: string;
          razorpay_signature: string;
        }) => {
          try {
            await verifyMutation.mutateAsync({
              agreementId: agreement.id,
              razorpayOrderId: response.razorpay_order_id,
              razorpayPaymentId: response.razorpay_payment_id,
              razorpaySignature: response.razorpay_signature,
            });
            toast.success("Payment Secured via Razorpay!");
            onOpenChange(false);
          } catch (err) {
            toast.error(extractErrorMessage(err, "Payment verification failed."));
          } finally {
            setPaying(false);
          }
        },
        modal: {
          ondismiss: () => setPaying(false),
        },
      });
      rzp.open();
    } catch (err) {
      toast.error(extractErrorMessage(err, "Unable to initiate payment."));
      setPaying(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg p-6">
        <DialogHeader>
          <DialogTitle>Complete Payment Secured</DialogTitle>
          <DialogDescription>
            Lock the agreed amount before the creator runs /work-start. Funds are only released after you approve deliverables.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 mt-2">
          <div className="rounded-2xl border border-border bg-muted/40 p-4 space-y-2 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Project</span>
              <span className="font-medium text-foreground truncate max-w-[60%]">
                {agreement.title}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Agreed Amount</span>
              <span className="font-heading text-lg font-bold text-foreground">
                {formatInrFromPaise(agreement.agreedAmountPaise)}
              </span>
            </div>
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>Platform Fee</span>
              <span>₹0 (Launch Waiver)</span>
            </div>
            <div className="pt-2 border-t border-border/70 flex items-center gap-2 text-xs text-emerald-600 dark:text-emerald-400">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>Protected under WeColax Payment Secured & 48h Review Vault</span>
            </div>
          </div>

          <div className="flex justify-end gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="rounded-xl cursor-pointer"
            >
              Later
            </Button>
            <Button
              type="button"
              onClick={handlePayNow}
              disabled={paying || createOrderMutation.isPending || demoCompleteMutation.isPending}
              className="rounded-xl cursor-pointer"
            >
              {(paying || createOrderMutation.isPending || demoCompleteMutation.isPending) ? (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              ) : (
                <CreditCard className="w-4 h-4 mr-2" />
              )}
              Pay {formatInrFromPaise(agreement.agreedAmountPaise)} via Razorpay
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export function WorkStartModal({
  open,
  onOpenChange,
  agreement,
  conversationId,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  agreement: ChatAgreementSummary | null;
  conversationId: string;
}) {
  if (!agreement) return null;
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {open && (
        <WorkStartForm
          key={agreement.id}
          onOpenChange={onOpenChange}
          agreement={agreement}
          conversationId={conversationId}
        />
      )}
    </Dialog>
  );
}

function WorkStartForm({
  onOpenChange,
  agreement,
  conversationId,
}: {
  onOpenChange: (open: boolean) => void;
  agreement: ChatAgreementSummary;
  conversationId: string;
}) {
  const { data: termsPayload } = useProjectTermsQuery(true);
  const acceptMutation = useCreatorAcceptAgreementMutation(conversationId);
  const cancelMutation = useCancelAgreementMutation(conversationId);
  const [accepted, setAccepted] = useState(false);

  const handleAccept = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!accepted) {
      toast.error("Please accept the Creator Delivery & Protection Terms.");
      return;
    }
    try {
      await acceptMutation.mutateAsync(agreement.id);
      toast.success("Terms accepted! Project is now IN_PROGRESS.");
      onOpenChange(false);
    } catch (err) {
      toast.error(extractErrorMessage(err, "Could not start project."));
    }
  };

  const handleDecline = async () => {
    try {
      await cancelMutation.mutateAsync({
        agreementId: agreement.id,
        reason: "Creator declined locked terms prior to starting work",
      });
      toast.info("Agreement declined and business refund triggered.");
      onOpenChange(false);
    } catch (err) {
      toast.error(extractErrorMessage(err, "Could not decline agreement."));
    }
  };

  return (
      <DialogContent className="sm:max-w-2xl max-h-[90dvh] overflow-y-auto p-6">
        <DialogHeader>
          <DialogTitle>/work-start · Creator Terms & Kickoff</DialogTitle>
          <DialogDescription>
            Verify the Payment Secured amount and accept your delivery, deadline, and anti-cheat terms to begin.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleAccept} className="space-y-4 mt-2">
          <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-3.5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>Payment Secured Verified</span>
            </div>
            <span className="font-heading text-base font-bold text-foreground">
              {formatInrFromPaise(agreement.agreedAmountPaise)}
            </span>
          </div>

          <div className="rounded-2xl border border-border bg-muted/30 p-3.5 space-y-1.5 text-xs">
            <p className="font-semibold text-foreground">{agreement.title}</p>
            <p className="text-muted-foreground">
              <span className="font-medium text-foreground">Deliverables:</span>{" "}
              {agreement.deliverables}
            </p>
            {agreement.acceptanceCriteria && (
              <p className="text-muted-foreground">
                <span className="font-medium text-foreground">Quality Specs:</span>{" "}
                {agreement.acceptanceCriteria}
              </p>
            )}
            <p className="text-muted-foreground">
              <span className="font-medium text-foreground">Deadline:</span>{" "}
              {new Date(agreement.deadline).toLocaleDateString("en-IN")} ·{" "}
              <span className="font-medium text-foreground">
                {agreement.revisionsIncluded} revisions included
              </span>
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-muted/40 p-4 space-y-2.5">
            <p className="text-xs font-semibold text-foreground">
              {termsPayload?.creator.title || "Creator Kickoff & Delivery Terms"}
            </p>
            <div className="max-h-40 overflow-y-auto space-y-2 pr-1 text-xs text-muted-foreground">
              {(termsPayload?.creator.clauses ?? []).map((clause) => (
                <div key={clause.heading}>
                  <p className="font-semibold text-foreground">{clause.heading}</p>
                  <p className="mt-0.5 leading-relaxed">{clause.body}</p>
                </div>
              ))}
            </div>
            <label className="flex items-start gap-2.5 pt-2 border-t border-border/70 cursor-pointer text-xs text-foreground">
              <input
                type="checkbox"
                checked={accepted}
                onChange={(e) => setAccepted(e.target.checked)}
                className="mt-0.5 rounded border-border"
              />
              <span>
                I commit to delivering genuine, on-brief work by the deadline and acknowledge all chat & submission logs are permanently audited.
              </span>
            </label>
          </div>

          <div className="flex flex-wrap justify-between gap-2 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={handleDecline}
              disabled={cancelMutation.isPending}
              className="rounded-xl text-destructive hover:text-destructive cursor-pointer"
            >
              Decline & Refund Business
            </Button>

            <div className="flex gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => onOpenChange(false)}
                className="rounded-xl cursor-pointer"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={acceptMutation.isPending || !accepted}
                className="rounded-xl cursor-pointer"
              >
                {acceptMutation.isPending && (
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                )}
                Accept Terms & Start Work
              </Button>
            </div>
          </div>
        </form>
      </DialogContent>
  );
}
