"use client";

import { BadgeCheck, ExternalLink, MapPin, Star } from "lucide-react";
import type { CreatorProfile, CreatorPublicShowcase } from "@/lib/api";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const AVAILABILITY_LABEL: Record<CreatorProfile["availability"], string> = {
  AVAILABLE: "Available",
  BUSY: "Busy",
  OPEN_TO_OFFERS: "Open to offers",
};

export function CreatorPublicPreview({
  profile,
  open,
  onOpenChange,
}: {
  profile: CreatorProfile | CreatorPublicShowcase;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const publicItems = profile.portfolioItems.filter((item) => item.isPublic);
  const displayName = profile.displayName || profile.fullName;
  const ratingStats =
    "ratingStats" in profile ? profile.ratingStats : undefined;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl max-h-[90dvh] overflow-y-auto p-6">
        <DialogHeader>
          <DialogTitle>Public Profile Preview</DialogTitle>
          <DialogDescription>
            How businesses see your profile on WeColax. Email and WhatsApp are kept private.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 mt-2">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 pb-4 border-b border-border">
            {profile.profilePhotoUrl ? (
              <img
                src={profile.profilePhotoUrl}
                alt={displayName}
                className="w-16 h-16 rounded-2xl object-cover border border-border shrink-0"
              />
            ) : (
              <div className="w-16 h-16 rounded-2xl bg-foreground text-background flex items-center justify-center font-heading font-700 text-xl shrink-0">
                {displayName.slice(0, 2).toUpperCase()}
              </div>
            )}

            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-heading font-700 text-xl text-foreground">
                  {displayName}
                </h3>
                {((profile as { isVerified?: boolean }).isVerified ||
                  profile.status.toLowerCase() === "verified") && (
                  <BadgeCheck className="w-4 h-4 text-sky-500" />
                )}
                <span className="text-[11px] rounded-full border border-border bg-muted px-2.5 py-0.5">
                  {AVAILABILITY_LABEL[profile.availability]}
                </span>
              </div>

              {profile.headline && (
                <p className="text-sm text-muted-foreground mt-0.5">
                  {profile.headline}
                </p>
              )}

              <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground mt-2">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" />
                  {[profile.city, profile.country].filter(Boolean).join(", ")}
                </span>
                {profile.startingPrice && (
                  <span>Starting at {profile.startingPrice}</span>
                )}
              </div>
            </div>
          </div>

          {profile.about && (
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
                About
              </h4>
              <p className="text-sm text-foreground leading-relaxed whitespace-pre-line">
                {profile.about}
              </p>
            </div>
          )}

          {(profile.createsContent.length > 0 || profile.skills.length > 0) && (
            <div className="space-y-3">
              {profile.createsContent.length > 0 && (
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
                    Categories
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {profile.createsContent.map((cat) => (
                      <span
                        key={cat}
                        className="text-xs rounded-full bg-muted px-3 py-1 font-medium"
                      >
                        {cat}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {profile.skills.length > 0 && (
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
                    Skills
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {profile.skills.map((skill) => (
                      <span
                        key={skill}
                        className="text-xs rounded-full border border-border px-3 py-1"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
              Portfolio ({publicItems.length})
            </h4>
            {publicItems.length === 0 ? (
              <p className="text-xs text-muted-foreground">
                No public portfolio projects added yet.
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {publicItems.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-xl border border-border overflow-hidden bg-muted/20"
                  >
                    {item.imageUrl && (
                      <img
                        src={item.imageUrl}
                        alt={item.title}
                        className="w-full h-28 object-cover border-b border-border"
                      />
                    )}
                    <div className="p-2.5">
                      <p className="text-[11px] text-muted-foreground">
                        {item.category}
                      </p>
                      <p className="font-medium text-sm text-foreground">
                        {item.title}
                      </p>
                      {item.projectUrl && (
                        <a
                          href={item.projectUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs text-foreground underline mt-1.5"
                        >
                          Open project <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {ratingStats && ratingStats.reviewCount > 0 && (
            <div className="space-y-3 pt-2 border-t border-border/70">
              <div className="flex items-center justify-between">
                <h4 className="font-heading font-600 text-sm text-foreground">
                  Verified Client Reviews
                </h4>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  {ratingStats.averageRating?.toFixed(1)} ·{" "}
                  {ratingStats.reviewCount} review
                  {ratingStats.reviewCount === 1 ? "" : "s"}
                </span>
              </div>
              <div className="space-y-2">
                {ratingStats.reviews.slice(0, 5).map((rev) => (
                  <div
                    key={rev.id}
                    className="rounded-xl border border-border bg-muted/20 p-3 text-xs space-y-1"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-foreground">
                        {rev.reviewerName} ·{" "}
                        <span className="font-normal text-muted-foreground">
                          {rev.projectTitle}
                        </span>
                      </span>
                      <span className="inline-flex items-center gap-1 font-semibold">
                        <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                        {rev.rating}.0
                      </span>
                    </div>
                    <p className="text-muted-foreground">{rev.comment}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
