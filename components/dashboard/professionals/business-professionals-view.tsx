"use client";

import { useState } from "react";
import {
  CheckCircle2,
  Eye,
  Loader2,
  MapPin,
  Search,
  Send,
  Star,
  Users,
} from "lucide-react";
import { toast } from "sonner";
import {
  ApiRequestError,
  type AvailabilityStatus,
  type ProfessionalDiscoveryItem,
} from "@/lib/api";
import {
  BUSINESS_CONTENT_TYPES,
  EXPERIENCE_LEVEL_OPTIONS,
} from "@/lib/constants";
import { useCreatorShowcaseQuery } from "@/hooks/use-chat";
import { useMyRequirementsQuery } from "@/hooks/use-requirements";
import {
  useInviteCreatorMutation,
  useProfessionalsQuery,
} from "@/hooks/use-reviews";
import { CreatorPublicPreview } from "@/components/dashboard/profile/creator-public-preview";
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

const AVAILABILITY_BADGE: Record<AvailabilityStatus, { label: string; cls: string }> = {
  AVAILABLE: {
    label: "Available",
    cls: "border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  },
  OPEN_TO_OFFERS: {
    label: "Open to offers",
    cls: "border-blue-500/30 bg-blue-500/10 text-blue-600 dark:text-blue-400",
  },
  BUSY: {
    label: "Busy",
    cls: "border-amber-500/30 bg-amber-500/10 text-amber-600 dark:text-amber-400",
  },
};

export function BusinessProfessionalsView() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("ALL");
  const [experienceLevel, setExperienceLevel] = useState("ALL");
  const [availability, setAvailability] = useState("ALL");

  const { data: creators = [], isLoading } = useProfessionalsQuery({
    q: search,
    category,
    experienceLevel,
    availability,
  });
  const { data: myRequirements = [] } = useMyRequirementsQuery();
  const openRequirements = myRequirements.filter((r) => r.status === "OPEN");

  const [previewCreatorId, setPreviewCreatorId] = useState<string | null>(null);
  const { data: showcaseCreator } = useCreatorShowcaseQuery(previewCreatorId);

  const [inviteTarget, setInviteTarget] =
    useState<ProfessionalDiscoveryItem | null>(null);

  return (
    <div className="space-y-6">
      {/* Filters */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="relative">
          <Search className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search creators, skills, city..."
            className="pl-9"
          />
        </div>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          aria-label="Filter by category"
          className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm"
        >
          <option value="ALL">All Categories</option>
          {BUSINESS_CONTENT_TYPES.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
        <select
          value={experienceLevel}
          onChange={(e) => setExperienceLevel(e.target.value)}
          aria-label="Filter by experience level"
          className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm"
        >
          <option value="ALL">All Experience Levels</option>
          {EXPERIENCE_LEVEL_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <select
          value={availability}
          onChange={(e) => setAvailability(e.target.value)}
          aria-label="Filter by availability"
          className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm"
        >
          <option value="ALL">Any Availability</option>
          <option value="AVAILABLE">Available</option>
          <option value="OPEN_TO_OFFERS">Open to offers</option>
          <option value="BUSY">Busy</option>
        </select>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
        </div>
      ) : creators.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-border/80 bg-card/50 p-12 text-center space-y-2">
          <Users className="w-8 h-8 mx-auto text-muted-foreground" />
          <p className="font-heading font-600 text-lg text-foreground">
            No matching creators found
          </p>
          <p className="text-xs text-muted-foreground">
            Try clearing a filter or broadening your search.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {creators.map((creator) => {
            const avail = AVAILABILITY_BADGE[creator.availability];
            return (
              <div
                key={creator.id}
                className="rounded-2xl border border-border bg-card p-5 flex flex-col justify-between gap-4 shadow-sm"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      {creator.profilePhotoUrl ? (
                        <img
                          src={creator.profilePhotoUrl}
                          alt={creator.name}
                          className="w-12 h-12 rounded-2xl object-cover border border-border shrink-0"
                        />
                      ) : (
                        <div className="w-12 h-12 rounded-2xl bg-foreground text-background flex items-center justify-center text-sm font-bold shrink-0">
                          {creator.name.slice(0, 2).toUpperCase()}
                        </div>
                      )}
                      <div className="min-w-0">
                        <p className="font-heading font-600 text-base text-foreground truncate">
                          {creator.name}
                        </p>
                        <p className="text-xs text-muted-foreground truncate">
                          {creator.headline || "Verified Creator"}
                        </p>
                        <p className="text-[11px] text-muted-foreground inline-flex items-center gap-1 mt-0.5">
                          <MapPin className="w-3 h-3" />
                          {[creator.city, creator.country].filter(Boolean).join(", ")}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`text-[10px] font-medium rounded-full border px-2.5 py-0.5 shrink-0 ${avail.cls}`}
                    >
                      {avail.label}
                    </span>
                  </div>

                  {/* Verified Rating & Starting Price */}
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs rounded-xl border border-border/70 bg-muted/30 px-3 py-2">
                    <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
                      <Star
                        className={`w-3.5 h-3.5 ${
                          creator.averageRating
                            ? "fill-amber-400 text-amber-400"
                            : "text-muted-foreground"
                        }`}
                      />
                      {creator.averageRating
                        ? `${creator.averageRating.toFixed(1)} (${creator.reviewCount} review${creator.reviewCount === 1 ? "" : "s"})`
                        : "New · No reviews yet"}
                    </span>
                    <span className="text-muted-foreground">
                      From{" "}
                      <strong className="text-foreground">
                        {creator.startingPrice}
                      </strong>
                    </span>
                  </div>

                  {creator.about && (
                    <p className="text-xs text-muted-foreground line-clamp-2">
                      {creator.about}
                    </p>
                  )}

                  {creator.skills.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {creator.skills.slice(0, 5).map((skill) => (
                        <span
                          key={skill}
                          className="text-[11px] rounded-full bg-muted px-2.5 py-0.5 text-muted-foreground"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-2 pt-2 border-t border-border/60">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => setPreviewCreatorId(creator.id)}
                    className="flex-1 rounded-xl cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5 mr-1.5" />
                    Portfolio
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    disabled={openRequirements.length === 0}
                    onClick={() => setInviteTarget(creator)}
                    className="flex-1 rounded-xl cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5 mr-1.5" />
                    {openRequirements.length === 0
                      ? "Post Requirement First"
                      : "Invite to Work"}
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {showcaseCreator && (
        <CreatorPublicPreview
          profile={{
            ...showcaseCreator,
            createdAt: "",
            whatsapp: "",
            email: "",
            completionPercentage: 100,
            missingFields: [],
          }}
          open={Boolean(previewCreatorId)}
          onOpenChange={(val) => !val && setPreviewCreatorId(null)}
        />
      )}

      {inviteTarget && (
        <InviteCreatorDialog
          open={Boolean(inviteTarget)}
          onOpenChange={(val) => !val && setInviteTarget(null)}
          creator={inviteTarget}
          openRequirements={openRequirements}
        />
      )}
    </div>
  );
}

function InviteCreatorDialog({
  open,
  onOpenChange,
  creator,
  openRequirements,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  creator: ProfessionalDiscoveryItem;
  openRequirements: Array<{ id: string; title: string; budget: string }>;
}) {
  const inviteMutation = useInviteCreatorMutation();
  const availableReqs = openRequirements.filter(
    (r) => !creator.invitedRequirementIds.includes(r.id)
  );
  const [requirementId, setRequirementId] = useState(
    availableReqs[0]?.id || openRequirements[0]?.id || ""
  );
  const [message, setMessage] = useState(
    `Hi ${creator.name}, we loved your portfolio and would like to invite you to send a work request for our project.`
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await inviteMutation.mutateAsync({
        requirementId,
        creatorId: creator.id,
        message: message.trim(),
      });
      toast.success(`Invitation sent to ${creator.name}!`);
      onOpenChange(false);
    } catch (err) {
      const firstField =
        err instanceof ApiRequestError && err.fieldErrors
          ? Object.values(err.fieldErrors).flat()[0]
          : undefined;
      toast.error(
        firstField ||
          (err instanceof ApiRequestError
            ? err.message
            : "Could not send invitation.")
      );
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg p-6">
        <DialogHeader>
          <DialogTitle>Invite {creator.name} to Work</DialogTitle>
          <DialogDescription>
            Choose one of your OPEN requirements. The creator will see an &ldquo;Invited by Brand&rdquo; highlight in their Discover feed.
          </DialogDescription>
        </DialogHeader>

        {availableReqs.length === 0 ? (
          <div className="py-6 text-center space-y-2 text-xs text-muted-foreground">
            <CheckCircle2 className="w-8 h-8 mx-auto text-emerald-500" />
            <p className="text-foreground font-medium">
              Already invited to all your currently OPEN requirements.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 mt-2">
            <div>
              <Label htmlFor="inv-req">Select Open Requirement *</Label>
              <select
                id="inv-req"
                value={requirementId}
                onChange={(e) => setRequirementId(e.target.value)}
                className="mt-1.5 flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm"
              >
                {availableReqs.map((req) => (
                  <option key={req.id} value={req.id}>
                    {req.title} ({req.budget})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <Label htmlFor="inv-msg">Personal Invite Note *</Label>
              <Textarea
                id="inv-msg"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="mt-1.5 min-h-[96px]"
                required
              />
            </div>

            <div className="flex justify-end gap-2">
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
                disabled={inviteMutation.isPending}
                className="rounded-xl cursor-pointer"
              >
                {inviteMutation.isPending && (
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                )}
                Send Invitation
              </Button>
            </div>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
