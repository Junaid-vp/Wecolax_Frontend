"use client";

import { useState } from "react";
import { Eye, Loader2, Lock, Plus, Save, X } from "lucide-react";
import { toast } from "sonner";
import {
  ApiRequestError,
  type AvailabilityStatus,
  type CreatorProfile,
  type ExperienceLevel,
} from "@/lib/api";
import {
  CREATOR_CONTENT_TYPES,
  EXPERIENCE_LEVEL_OPTIONS,
} from "@/lib/constants";
import {
  useCreatorProfileQuery,
  useUpdateCreatorProfileMutation,
} from "@/hooks/use-profile";
import { ImageUpload } from "@/components/forms/image-upload";
import { ProfileCompletionCard } from "@/components/dashboard/profile/profile-completion-card";
import { PortfolioManager } from "@/components/dashboard/profile/portfolio-manager";
import { CreatorPublicPreview } from "@/components/dashboard/profile/creator-public-preview";
import { CreatorPayoutCard } from "@/components/dashboard/profile/creator-payout-card";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const AVAILABILITY_OPTIONS: Array<{ value: AvailabilityStatus; label: string }> = [
  { value: "AVAILABLE", label: "Available for work" },
  { value: "OPEN_TO_OFFERS", label: "Open to offers" },
  { value: "BUSY", label: "Currently busy" },
];

function CreatorProfileForm({ profile }: { profile: CreatorProfile }) {
  const updateMutation = useUpdateCreatorProfileMutation();
  const [previewOpen, setPreviewOpen] = useState(false);
  const [skillInput, setSkillInput] = useState("");
  const [languageInput, setLanguageInput] = useState("");

  const [form, setForm] = useState({
    fullName: profile.fullName || "",
    displayName: profile.displayName || "",
    headline: profile.headline || "",
    about: profile.about || "",
    country: profile.country || "",
    state: profile.state || "",
    city: profile.city || "",
    instagramOrPortfolio: profile.instagramOrPortfolio || "",
    createsContent: profile.createsContent || [],
    createsContentOther: profile.createsContentOther || "",
    skills: profile.skills || [],
    startingPrice: profile.startingPrice || "",
    whatsapp: profile.whatsapp || "",
    profilePhotoUrl: profile.profilePhotoUrl || "",
    portfolioLink: profile.portfolioLink || "",
    websiteUrl: profile.websiteUrl || "",
    linkedinUrl: profile.linkedinUrl || "",
    languages: profile.languages || [],
    experienceLevel: (profile.experienceLevel || "") as ExperienceLevel | "",
    availability: profile.availability || ("AVAILABLE" as AvailabilityStatus),
  });
  const [errors, setErrors] = useState<Record<string, string[]>>({});

  const updateField = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const toggleCategory = (cat: string) => {
    setForm((prev) => {
      const next = prev.createsContent.includes(cat)
        ? prev.createsContent.filter((c) => c !== cat)
        : [...prev.createsContent, cat];
      return { ...prev, createsContent: next };
    });
  };

  const addTag = (
    field: "skills" | "languages",
    rawValue: string,
    clearInput: () => void
  ) => {
    const trimmed = rawValue.trim();
    if (!trimmed) return;
    setForm((prev) => {
      if (prev[field].some((item) => item.toLowerCase() === trimmed.toLowerCase())) {
        return prev;
      }
      return { ...prev, [field]: [...prev[field], trimmed] };
    });
    clearInput();
  };

  const removeTag = (field: "skills" | "languages", tag: string) => {
    setForm((prev) => ({
      ...prev,
      [field]: prev[field].filter((item) => item !== tag),
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    try {
      await updateMutation.mutateAsync(form);
      toast.success("Creator profile saved.");
    } catch (err) {
      if (err instanceof ApiRequestError) {
        if (err.fieldErrors) setErrors(err.fieldErrors);
        toast.error(err.message);
      } else {
        toast.error("Failed to update creator profile.");
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">
          Keep your profile updated so businesses can discover and shortlist you.
        </p>
        <Button
          type="button"
          variant="outline"
          onClick={() => setPreviewOpen(true)}
          className="min-h-[44px] rounded-xl cursor-pointer"
        >
          <Eye className="w-4 h-4 mr-2" />
          Preview Public Profile
        </Button>
      </div>

      <ProfileCompletionCard
        completionPercentage={profile.completionPercentage}
        missingFields={profile.missingFields}
        status={profile.status}
      />

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Identity */}
        <div className="rounded-2xl border border-border bg-card p-5 sm:p-6 space-y-5">
          <div>
            <h2 className="font-heading font-600 text-lg text-foreground">
              Professional Identity
            </h2>
            <p className="text-xs text-muted-foreground mt-0.5">
              How you appear to businesses across the WeColax marketplace.
            </p>
          </div>

          <div className="flex flex-col items-center py-2">
            <Label className="mb-3 block text-center">Profile Photo</Label>
            <ImageUpload
              value={form.profilePhotoUrl}
              onChange={(url) => updateField("profilePhotoUrl", url)}
              label="Upload profile photo"
              variant="circle"
            />
            {errors.profilePhotoUrl && (
              <p className="text-xs text-destructive mt-2 text-center">
                {errors.profilePhotoUrl[0]}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="cp-fullname">Full Name *</Label>
              <Input
                id="cp-fullname"
                value={form.fullName}
                onChange={(e) => updateField("fullName", e.target.value)}
                className="mt-1.5"
              />
              {errors.fullName && (
                <p className="text-xs text-destructive mt-1">{errors.fullName[0]}</p>
              )}
            </div>
            <div>
              <Label htmlFor="cp-display">Display Name</Label>
              <Input
                id="cp-display"
                value={form.displayName}
                onChange={(e) => updateField("displayName", e.target.value)}
                placeholder="Public name or studio name"
                className="mt-1.5"
              />
            </div>
          </div>

          <div>
            <Label htmlFor="cp-headline">Professional Headline</Label>
            <Input
              id="cp-headline"
              value={form.headline}
              onChange={(e) => updateField("headline", e.target.value)}
              placeholder="e.g. UGC Creator, Reels Editor & Product Photographer"
              className="mt-1.5"
            />
          </div>

          <div>
            <Label htmlFor="cp-about">About / Bio</Label>
            <Textarea
              id="cp-about"
              value={form.about}
              onChange={(e) => updateField("about", e.target.value)}
              placeholder="Share your experience, style, and the kind of brands you love working with..."
              className="mt-1.5 min-h-[100px]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <Label htmlFor="cp-country">Country *</Label>
              <Input
                id="cp-country"
                value={form.country}
                onChange={(e) => updateField("country", e.target.value)}
                className="mt-1.5"
              />
            </div>
            <div>
              <Label htmlFor="cp-state">State *</Label>
              <Input
                id="cp-state"
                value={form.state}
                onChange={(e) => updateField("state", e.target.value)}
                className="mt-1.5"
              />
            </div>
            <div>
              <Label htmlFor="cp-city">City *</Label>
              <Input
                id="cp-city"
                value={form.city}
                onChange={(e) => updateField("city", e.target.value)}
                className="mt-1.5"
              />
            </div>
          </div>

          {/* Languages */}
          <div>
            <Label htmlFor="cp-lang">Languages</Label>
            <div className="flex gap-2 mt-1.5">
              <Input
                id="cp-lang"
                value={languageInput}
                onChange={(e) => setLanguageInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addTag("languages", languageInput, () => setLanguageInput(""));
                  }
                }}
                placeholder="Add a language (e.g. English, Malayalam)"
              />
              <Button
                type="button"
                variant="outline"
                onClick={() =>
                  addTag("languages", languageInput, () => setLanguageInput(""))
                }
                className="min-h-[36px] cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </Button>
            </div>
            {form.languages.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mt-2.5">
                {form.languages.map((lang) => (
                  <span
                    key={lang}
                    className="inline-flex items-center gap-1 rounded-full border border-border bg-muted/50 px-3 py-1 text-xs"
                  >
                    {lang}
                    <button
                      type="button"
                      onClick={() => removeTag("languages", lang)}
                      aria-label={`Remove ${lang}`}
                      className="hover:text-destructive cursor-pointer"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Categories, Skills & Experience */}
        <div className="rounded-2xl border border-border bg-card p-5 sm:p-6 space-y-5">
          <div>
            <h2 className="font-heading font-600 text-lg text-foreground">
              Skills, Categories & Experience
            </h2>
          </div>

          <div>
            <Label>Categories *</Label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-2">
              {CREATOR_CONTENT_TYPES.map((type) => (
                <label
                  key={type}
                  className="flex items-center gap-2 text-xs p-2.5 rounded-lg border border-border hover:bg-muted/60 cursor-pointer transition-colors min-h-[44px]"
                >
                  <Checkbox
                    checked={form.createsContent.includes(type)}
                    onCheckedChange={() => toggleCategory(type)}
                  />
                  {type}
                </label>
              ))}
            </div>
            {form.createsContent.includes("Other") && (
              <Input
                value={form.createsContentOther}
                onChange={(e) =>
                  updateField("createsContentOther", e.target.value)
                }
                placeholder="Specify category"
                className="mt-2"
              />
            )}
            {errors.createsContent && (
              <p className="text-xs text-destructive mt-1">
                {errors.createsContent[0]}
              </p>
            )}
          </div>

          <div>
            <Label htmlFor="cp-skill">Skills</Label>
            <div className="flex gap-2 mt-1.5">
              <Input
                id="cp-skill"
                value={skillInput}
                onChange={(e) => setSkillInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addTag("skills", skillInput, () => setSkillInput(""));
                  }
                }}
                placeholder="Add skill (e.g. Premiere Pro, Figma, Color Grading)"
              />
              <Button
                type="button"
                variant="outline"
                onClick={() => addTag("skills", skillInput, () => setSkillInput(""))}
                className="min-h-[36px] cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </Button>
            </div>
            {form.skills.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mt-2.5">
                {form.skills.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center gap-1 rounded-full border border-border bg-background px-3 py-1 text-xs"
                  >
                    {skill}
                    <button
                      type="button"
                      onClick={() => removeTag("skills", skill)}
                      aria-label={`Remove ${skill}`}
                      className="hover:text-destructive cursor-pointer"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <Label htmlFor="cp-exp">Experience Level</Label>
              <select
                id="cp-exp"
                value={form.experienceLevel}
                onChange={(e) => updateField("experienceLevel", e.target.value)}
                className="mt-1.5 flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-xs focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              >
                <option value="">Select experience</option>
                {EXPERIENCE_LEVEL_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <Label htmlFor="cp-avail">Availability</Label>
              <select
                id="cp-avail"
                value={form.availability}
                onChange={(e) => updateField("availability", e.target.value)}
                className="mt-1.5 flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-xs focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              >
                {AVAILABILITY_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <Label htmlFor="cp-price">Starting Price</Label>
              <Input
                id="cp-price"
                value={form.startingPrice}
                onChange={(e) => updateField("startingPrice", e.target.value)}
                placeholder="e.g. ₹2,500"
                className="mt-1.5"
              />
            </div>
          </div>
        </div>

        {/* Links & Private Contact */}
        <div className="rounded-2xl border border-border bg-card p-5 sm:p-6 space-y-4">
          <h2 className="font-heading font-600 text-lg text-foreground">
            External Links & Private Contact
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="cp-insta">Instagram / Social Handle</Label>
              <Input
                id="cp-insta"
                value={form.instagramOrPortfolio}
                onChange={(e) =>
                  updateField("instagramOrPortfolio", e.target.value)
                }
                placeholder="@handle"
                className="mt-1.5"
              />
            </div>
            <div>
              <Label htmlFor="cp-portfolio">External Portfolio URL</Label>
              <Input
                id="cp-portfolio"
                type="url"
                value={form.portfolioLink}
                onChange={(e) => updateField("portfolioLink", e.target.value)}
                placeholder="https://behance.net/..."
                className="mt-1.5"
              />
              {errors.portfolioLink && (
                <p className="text-xs text-destructive mt-1">
                  {errors.portfolioLink[0]}
                </p>
              )}
            </div>
            <div>
              <Label htmlFor="cp-website">Website URL</Label>
              <Input
                id="cp-website"
                type="url"
                value={form.websiteUrl}
                onChange={(e) => updateField("websiteUrl", e.target.value)}
                placeholder="https://yoursite.com"
                className="mt-1.5"
              />
            </div>
            <div>
              <Label htmlFor="cp-linkedin">LinkedIn URL</Label>
              <Input
                id="cp-linkedin"
                type="url"
                value={form.linkedinUrl}
                onChange={(e) => updateField("linkedinUrl", e.target.value)}
                placeholder="https://linkedin.com/in/..."
                className="mt-1.5"
              />
            </div>
          </div>

          <div className="pt-3 border-t border-border/60 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="cp-whatsapp" className="inline-flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-muted-foreground" />
                WhatsApp / Phone (Private)
              </Label>
              <Input
                id="cp-whatsapp"
                type="tel"
                value={form.whatsapp}
                onChange={(e) => updateField("whatsapp", e.target.value)}
                className="mt-1.5"
              />
              {errors.whatsapp && (
                <p className="text-xs text-destructive mt-1">
                  {errors.whatsapp[0]}
                </p>
              )}
            </div>
            <div>
              <Label htmlFor="cp-email" className="inline-flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-muted-foreground" />
                Verified Email (Private)
              </Label>
              <Input
                id="cp-email"
                value={profile.email}
                disabled
                className="mt-1.5 opacity-70"
              />
            </div>
          </div>
        </div>

        <div className="flex justify-end">
          <Button
            type="submit"
            disabled={updateMutation.isPending}
            className="min-h-[44px] px-6 rounded-xl font-semibold cursor-pointer"
          >
            {updateMutation.isPending ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Saving profile...
              </>
            ) : (
              <>
                <Save className="w-4 h-4 mr-2" />
                Save Creator Profile
              </>
            )}
          </Button>
        </div>
      </form>

      {/* Portfolio Manager (Separate from Profile Form) */}
      <PortfolioManager items={profile.portfolioItems} />

      {/* Razorpay Route Payout Onboarding */}
      <CreatorPayoutCard />

      <CreatorPublicPreview
        profile={profile}
        open={previewOpen}
        onOpenChange={setPreviewOpen}
      />
    </div>
  );
}

export function CreatorProfileView() {
  const { data: profile, isLoading, isError } = useCreatorProfileQuery();

  if (isLoading) {
    return (
      <div className="rounded-3xl border border-border bg-card/50 p-10 flex items-center justify-center min-h-[320px]">
        <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (isError || !profile) {
    return (
      <div className="rounded-3xl border border-destructive/30 bg-destructive/10 p-6 text-sm text-destructive text-center">
        Could not load creator profile. Please refresh and try again.
      </div>
    );
  }

  return <CreatorProfileForm profile={profile} />;
}
