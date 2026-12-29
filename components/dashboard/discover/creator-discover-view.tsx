"use client";

import { useState } from "react";
import {
  Calendar,
  Loader2,
  MapPin,
  MessageSquare,
  RefreshCw,
  Search,
  Send,
} from "lucide-react";
import { toast } from "sonner";
import {
  ApiRequestError,
  type DiscoverRequirementItem,
} from "@/lib/api";
import {
  BUSINESS_CONTENT_TYPES,
  EXPERIENCE_LEVEL_OPTIONS,
} from "@/lib/constants";
import {
  useDiscoverRequirementsQuery,
  useSubmitWorkRequestMutation,
} from "@/hooks/use-requirements";
import { useAuthStore } from "@/stores/auth-store";
import { useChatStore } from "@/stores/chat-store";
import { Button } from "@/components/ui/button";
import { VerifiedBadge } from "@/components/ui/verified-badge";
import { CustomSelect } from "@/components/ui/custom-select";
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

export function CreatorDiscoverView() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("ALL");
  const [experienceLevel, setExperienceLevel] = useState("ALL");

  const [selectedReq, setSelectedReq] =
    useState<DiscoverRequirementItem | null>(null);
  const [proposalMessage, setProposalMessage] = useState("");
  const [proposedPrice, setProposedPrice] = useState("");
  const [deliveryTimeline, setDeliveryTimeline] = useState("");

  const setActiveDockTab = useAuthStore((state) => state.setActiveDockTab);
  const setActiveConversationId = useChatStore(
    (state) => state.setActiveConversationId
  );

  const { data: items = [], isLoading } = useDiscoverRequirementsQuery({
    q: search,
    category,
    experienceLevel,
  });
  const submitRequestMutation = useSubmitWorkRequestMutation();

  const openChat = (conversationId: string | null) => {
    if (conversationId) {
      setActiveConversationId(conversationId);
    }
    setActiveDockTab("messages");
  };

  const openRequestModal = (item: DiscoverRequirementItem) => {
    setSelectedReq(item);
    setProposalMessage("");
    setProposedPrice(item.budget);
    setDeliveryTimeline("");
  };

  const handleSubmitRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedReq) return;

    try {
      const res = await submitRequestMutation.mutateAsync({
        requirementId: selectedReq.id,
        payload: {
          proposalMessage,
          proposedPrice,
          deliveryTimeline,
        },
      });
      toast.success("Work request sent! Opening chat...");
      setSelectedReq(null);
      openChat(res.conversationId);
    } catch (err) {
      if (err instanceof ApiRequestError && err.status === 409) {
        toast.info(err.message);
        setSelectedReq(null);
        return;
      }
      const firstFieldError =
        err instanceof ApiRequestError && err.fieldErrors
          ? Object.values(err.fieldErrors).flat()[0]
          : undefined;
      toast.error(
        firstFieldError ||
          (err instanceof ApiRequestError
            ? err.message
            : "Could not send work request.")
      );
    }
  };

  return (
    <div className="space-y-6">
      {/* Filters */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="relative">
          <Search className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search works, deliverables, skills..."
            className="pl-9"
          />
        </div>
        <CustomSelect
          value={category}
          onValueChange={setCategory}
          ariaLabel="Filter by category"
          options={[
            { value: "ALL", label: "All Categories" },
            ...BUSINESS_CONTENT_TYPES.map((type) => ({
              value: type,
              label: type,
            })),
          ]}
        />
        <CustomSelect
          value={experienceLevel}
          onValueChange={setExperienceLevel}
          ariaLabel="Filter by experience"
          options={[
            { value: "ALL", label: "All Experience Levels" },
            ...EXPERIENCE_LEVEL_OPTIONS.map((opt) => ({
              value: opt.value,
              label: opt.label,
            })),
          ]}
        />
      </div>

      {isLoading ? (
        <div className="rounded-3xl border border-border bg-card/50 p-10 flex justify-center">
          <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
        </div>
      ) : items.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-border bg-card/40 p-10 text-center">
          <h2 className="font-heading font-600 text-lg text-foreground">
            No matching open requirements
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            Try clearing your filters or check back soon for new business posts.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {items.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl border border-border bg-card p-5 flex flex-col justify-between gap-4 shadow-sm"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    {item.business.logoUrl ? (
                      <img
                        src={item.business.logoUrl}
                        alt={item.business.businessName}
                        className="w-9 h-9 rounded-xl object-cover border border-border shrink-0"
                      />
                    ) : (
                      <div className="w-9 h-9 rounded-xl bg-muted flex items-center justify-center text-xs font-bold shrink-0">
                        {item.business.businessName.slice(0, 2).toUpperCase()}
                      </div>
                    )}
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <p className="text-sm font-semibold text-foreground truncate">
                          {item.business.businessName}
                        </p>
                        {item.business.isVerified && <VerifiedBadge />}
                      </div>
                      <p className="text-[11px] text-muted-foreground inline-flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {[item.business.city, item.business.country]
                          .filter(Boolean)
                          .join(", ")}
                      </p>
                    </div>
                  </div>
                  <span className="text-[11px] font-medium rounded-full border border-border bg-muted/60 px-2.5 py-0.5 shrink-0">
                    {item.category}
                  </span>
                </div>

                <div>
                  {item.myInvite && (
                    <div className="mb-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-[11px] text-emerald-700 dark:text-emerald-300">
                      <span className="font-semibold">Invited by Brand:</span>{" "}
                      {item.myInvite.message}
                    </div>
                  )}
                  <h3 className="font-heading font-600 text-lg text-foreground leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-1 line-clamp-3">
                    {item.description}
                  </p>
                </div>

                <div className="rounded-xl bg-muted/40 border border-border/60 p-3 text-xs">
                  <span className="font-semibold text-foreground">Deliverables: </span>
                  <span className="text-muted-foreground">{item.deliverables}</span>
                </div>

                {item.skills.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {item.skills.map((skill) => (
                      <span
                        key={skill}
                        className="text-[11px] rounded-full border border-border px-2.5 py-0.5 text-muted-foreground"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                )}

                <div className="flex flex-wrap gap-3 text-xs text-muted-foreground pt-1">
                  <span className="font-semibold text-foreground">
                    {item.budget} ({item.budgetType.toLowerCase()})
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <RefreshCw className="w-3.5 h-3.5" />
                    {item.maxRevisions} revisions included
                  </span>
                  {item.deadline && (
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      Due {new Date(item.deadline).toLocaleDateString()}
                    </span>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-border/60 gap-2">
                {item.myRequest ? (
                  <>
                    <span className="text-xs font-medium text-muted-foreground">
                      Request status:{" "}
                      <strong className="text-foreground">
                        {item.myRequest.status}
                      </strong>
                    </span>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => openChat(item.myRequest!.conversationId)}
                      className="min-h-[40px] rounded-xl cursor-pointer"
                    >
                      <MessageSquare className="w-3.5 h-3.5 mr-1.5" />
                      Open Chat
                    </Button>
                  </>
                ) : (
                  <Button
                    type="button"
                    onClick={() => openRequestModal(item)}
                    className="w-full min-h-[44px] rounded-xl font-semibold cursor-pointer"
                  >
                    <Send className="w-4 h-4 mr-2" />
                    Request to Work
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      <Dialog
        open={Boolean(selectedReq)}
        onOpenChange={(val) => !val && setSelectedReq(null)}
      >
        <DialogContent className="sm:max-w-lg p-6">
          <DialogHeader>
            <DialogTitle>Send Work Request</DialogTitle>
            <DialogDescription>
              {selectedReq?.title} · {selectedReq?.maxRevisions ?? 2} revisions included
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmitRequest} className="space-y-4 mt-2">
            <div>
              <Label htmlFor="wr-msg">Your Proposal Message *</Label>
              <Textarea
                id="wr-msg"
                value={proposalMessage}
                onChange={(e) => setProposalMessage(e.target.value)}
                placeholder="Introduce yourself and explain why you're a great fit for this work..."
                className="mt-1.5 min-h-[100px]"
                required
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="wr-price">Proposed Price *</Label>
                <Input
                  id="wr-price"
                  value={proposedPrice}
                  onChange={(e) => setProposedPrice(e.target.value)}
                  placeholder="e.g. ₹15,000"
                  className="mt-1.5"
                  required
                />
              </div>
              <div>
                <Label htmlFor="wr-time">Estimated Delivery *</Label>
                <Input
                  id="wr-time"
                  value={deliveryTimeline}
                  onChange={(e) => setDeliveryTimeline(e.target.value)}
                  placeholder="e.g. 5 days"
                  className="mt-1.5"
                  required
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setSelectedReq(null)}
                className="min-h-[44px] cursor-pointer"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={submitRequestMutation.isPending}
                className="min-h-[44px] cursor-pointer"
              >
                {submitRequestMutation.isPending ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4 mr-2" />
                    Send Request
                  </>
                )}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
