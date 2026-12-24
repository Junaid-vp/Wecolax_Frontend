"use client";

import { useState } from "react";
import { Loader2, Star } from "lucide-react";
import { toast } from "sonner";
import { ApiRequestError, type UserRole } from "@/lib/api";
import { useSubmitProjectReviewMutation } from "@/hooks/use-reviews";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

function StarPicker({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (n: number) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-xs font-medium text-foreground">{label}</span>
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            type="button"
            onClick={() => onChange(n)}
            aria-label={`${label}: ${n} stars`}
            className="p-1 cursor-pointer transition-transform hover:scale-110"
          >
            <Star
              className={cn(
                "w-4 h-4",
                n <= value
                  ? "fill-amber-400 text-amber-400"
                  : "text-muted-foreground/40"
              )}
            />
          </button>
        ))}
      </div>
    </div>
  );
}

export function ProjectReviewModal({
  open,
  onOpenChange,
  projectId,
  projectTitle,
  counterpartName,
  role,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  projectId: string;
  projectTitle: string;
  counterpartName: string;
  role: UserRole;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {open && (
        <ProjectReviewForm
          key={`${projectId}-${role}`}
          onOpenChange={onOpenChange}
          projectId={projectId}
          projectTitle={projectTitle}
          counterpartName={counterpartName}
          role={role}
        />
      )}
    </Dialog>
  );
}

function ProjectReviewForm({
  onOpenChange,
  projectId,
  projectTitle,
  counterpartName,
  role,
}: {
  onOpenChange: (open: boolean) => void;
  projectId: string;
  projectTitle: string;
  counterpartName: string;
  role: UserRole;
}) {
  const submitMutation = useSubmitProjectReviewMutation(projectId);
  const [rating, setRating] = useState(5);
  const [qualityRating, setQualityRating] = useState(5);
  const [communicationRating, setCommunicationRating] = useState(5);
  const [timelinessRating, setTimelinessRating] = useState(5);
  const [comment, setComment] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await submitMutation.mutateAsync({
        rating,
        qualityRating,
        communicationRating,
        timelinessRating,
        comment: comment.trim(),
      });
      toast.success("Verified review published!");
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
            : "Could not submit review.")
      );
    }
  };

  return (
    <DialogContent className="sm:max-w-lg p-6">
      <DialogHeader>
        <DialogTitle>Review {counterpartName}</DialogTitle>
        <DialogDescription>
          Verified collaboration review for &ldquo;{projectTitle}&rdquo;.
        </DialogDescription>
      </DialogHeader>

      <form onSubmit={handleSubmit} className="space-y-4 mt-2">
        <div className="rounded-2xl border border-border bg-muted/30 p-4 space-y-2.5">
          <StarPicker label="Overall Experience" value={rating} onChange={setRating} />
          <StarPicker
            label={role === "business" ? "Work Quality" : "Brief Clarity"}
            value={qualityRating}
            onChange={setQualityRating}
          />
          <StarPicker
            label="Communication"
            value={communicationRating}
            onChange={setCommunicationRating}
          />
          <StarPicker
            label={role === "business" ? "Timeliness" : "Review Responsiveness"}
            value={timelinessRating}
            onChange={setTimelinessRating}
          />
        </div>

        <div>
          <Label htmlFor="rev-comment">Your Review *</Label>
          <Textarea
            id="rev-comment"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder={`Share how working with ${counterpartName} went...`}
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
            disabled={submitMutation.isPending}
            className="rounded-xl cursor-pointer"
          >
            {submitMutation.isPending && (
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            )}
            Publish Verified Review
          </Button>
        </div>
      </form>
    </DialogContent>
  );
}
