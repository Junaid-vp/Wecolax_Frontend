"use client";

import { useState } from "react";
import { Building2, CheckCircle2, Landmark, Loader2, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { ApiRequestError } from "@/lib/api";
import {
  useCreatorPayoutQuery,
  useSetupCreatorPayoutMutation,
} from "@/hooks/use-projects";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function CreatorPayoutCard() {
  const { data: payout, isLoading } = useCreatorPayoutQuery(true);
  const setupMutation = useSetupCreatorPayoutMutation();

  const [editing, setEditing] = useState(false);
  const [accountHolderName, setAccountHolderName] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [ifscCode, setIfscCode] = useState("");
  const [panNumber, setPanNumber] = useState("");
  const [bankName, setBankName] = useState("");

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await setupMutation.mutateAsync({
        accountHolderName: accountHolderName.trim(),
        accountNumber: accountNumber.trim(),
        ifscCode: ifscCode.trim().toUpperCase(),
        panNumber: panNumber.trim().toUpperCase(),
        bankName: bankName.trim(),
      });
      toast.success("Bank account & Razorpay Route payout details saved!");
      setEditing(false);
      setAccountNumber("");
      setPanNumber("");
    } catch (err) {
      const firstField =
        err instanceof ApiRequestError && err.fieldErrors
          ? Object.values(err.fieldErrors).flat()[0]
          : undefined;
      toast.error(
        firstField ||
          (err instanceof ApiRequestError
            ? err.message
            : "Could not save payout bank details.")
      );
    }
  };

  const isConfigured = payout && payout.payoutStatus !== "NOT_CONFIGURED";
  const showForm = !isConfigured || editing;

  return (
    <section className="rounded-3xl border border-border bg-card p-6 sm:p-8 space-y-5 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="font-heading font-600 text-lg text-foreground flex items-center gap-2">
            <Landmark className="w-5 h-5" />
            <span>Payout &amp; Bank Account (Razorpay Route)</span>
          </h3>
          <p className="text-xs text-muted-foreground mt-1">
            Required to receive automated payouts from Payment Secured projects. Bank &amp; PAN numbers are AES-256 encrypted and masked.
          </p>
        </div>

        {payout && (
          <span
            className={`text-[11px] font-medium rounded-full border px-3 py-1 shrink-0 ${
              payout.payoutStatus === "ACTIVE"
                ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                : payout.payoutStatus === "PENDING_KYC"
                  ? "border-amber-500/30 bg-amber-500/10 text-amber-600 dark:text-amber-400"
                  : "border-border bg-muted text-muted-foreground"
            }`}
          >
            {payout.payoutStatus.replaceAll("_", " ")}
          </span>
        )}
      </div>

      {isLoading ? (
        <div className="py-6 flex justify-center">
          <Loader2 className="w-5 h-5 animate-spin text-muted-foreground" />
        </div>
      ) : (
        <>
          {isConfigured && (
            <div className="rounded-2xl border border-emerald-500/25 bg-emerald-500/5 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
              <div className="space-y-1">
                <p className="font-semibold text-foreground flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  <span>{payout.payoutAccountHolderName}</span>
                  {payout.payoutBankName && (
                    <span className="text-muted-foreground font-normal">
                      · {payout.payoutBankName}
                    </span>
                  )}
                </p>
                <p className="text-muted-foreground font-mono">
                  A/C •••• {payout.payoutAccountLast4} · IFSC {payout.payoutIfsc} · PAN{" "}
                  {payout.payoutPanMasked}
                </p>
                {payout.razorpayAccountId && (
                  <p className="text-[11px] text-muted-foreground">
                    Razorpay Route Account:{" "}
                    <code className="text-foreground">{payout.razorpayAccountId}</code>
                  </p>
                )}
              </div>

              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setEditing((v) => !v)}
                className="rounded-xl shrink-0 cursor-pointer"
              >
                {editing ? "Cancel Edit" : "Update Bank Details"}
              </Button>
            </div>
          )}

          {showForm && (
            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="po-holder">Account Holder Name *</Label>
                  <Input
                    id="po-holder"
                    value={accountHolderName}
                    onChange={(e) => setAccountHolderName(e.target.value)}
                    placeholder="Legal name matching bank & PAN"
                    className="mt-1.5"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="po-bank">Bank Name (Optional)</Label>
                  <Input
                    id="po-bank"
                    value={bankName}
                    onChange={(e) => setBankName(e.target.value)}
                    placeholder="e.g. HDFC Bank"
                    className="mt-1.5"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="po-acc">Bank Account Number *</Label>
                  <Input
                    id="po-acc"
                    value={accountNumber}
                    onChange={(e) => setAccountNumber(e.target.value)}
                    placeholder="9–18 digits"
                    className="mt-1.5 font-mono"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="po-ifsc">IFSC Code *</Label>
                  <Input
                    id="po-ifsc"
                    value={ifscCode}
                    onChange={(e) => setIfscCode(e.target.value.toUpperCase())}
                    placeholder="e.g. HDFC0001234"
                    className="mt-1.5 font-mono uppercase"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="po-pan">PAN Number *</Label>
                  <Input
                    id="po-pan"
                    value={panNumber}
                    onChange={(e) => setPanNumber(e.target.value.toUpperCase())}
                    placeholder="e.g. ABCDE1234F"
                    className="mt-1.5 font-mono uppercase"
                    required
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <p className="text-[11px] text-muted-foreground inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                  <span>
                    <Building2 className="w-3 h-3 inline mr-1" />
                    Direct bank settlements powered by Razorpay Route
                  </span>
                </p>
                <Button
                  type="submit"
                  disabled={setupMutation.isPending}
                  className="rounded-xl cursor-pointer"
                >
                  {setupMutation.isPending && (
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  )}
                  Save &amp; Link Payout Account
                </Button>
              </div>
            </form>
          )}
        </>
      )}
    </section>
  );
}
