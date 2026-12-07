"use client";

import { useState } from "react";
import { Loader2, Lock, Save } from "lucide-react";
import { toast } from "sonner";
import {
  ApiRequestError,
  type BusinessProfile,
  type ContentFrequency,
} from "@/lib/api";
import {
  BUSINESS_CATEGORIES,
  BUSINESS_CONTENT_TYPES,
  CONTENT_FREQUENCY_OPTIONS,
} from "@/lib/constants";
import {
  useBusinessProfileQuery,
  useUpdateBusinessProfileMutation,
} from "@/hooks/use-profile";
import { ImageUpload } from "@/components/forms/image-upload";
import { ProfileCompletionCard } from "@/components/dashboard/profile/profile-completion-card";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const BUSINESS_TYPES = [
  "Startup",
  "D2C / E-commerce",
  "Brand",
  "Agency",
  "Local Business",
  "Enterprise",
  "Other",
];

function BusinessProfileForm({ profile }: { profile: BusinessProfile }) {
  const updateMutation = useUpdateBusinessProfileMutation();

  const [form, setForm] = useState({
    businessName: profile.businessName || "",
    tagline: profile.tagline || "",
    about: profile.about || "",
    businessType: profile.businessType || "",
    contactName: profile.contactName || "",
    category: profile.category || [],
    categoryOther: profile.categoryOther || "",
    country: profile.country || "",
    state: profile.state || "",
    city: profile.city || "",
    instagramOrWebsite: profile.instagramOrWebsite || "",
    websiteUrl: profile.websiteUrl || "",
    linkedinUrl: profile.linkedinUrl || "",
    contentNeeded: profile.contentNeeded || [],
    contentNeededOther: profile.contentNeededOther || "",
    whatsapp: profile.whatsapp || "",
    logoUrl: profile.logoUrl || "",
    monthlyBudget: profile.monthlyBudget || "",
    frequency: (profile.frequency || "") as ContentFrequency | "",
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

  const toggleItem = (field: "category" | "contentNeeded", item: string) => {
    setForm((prev) => {
      const list = prev[field];
      const next = list.includes(item)
        ? list.filter((v) => v !== item)
        : [...list, item];
      return { ...prev, [field]: next };
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    try {
      await updateMutation.mutateAsync(form);
      toast.success("Business profile saved.");
    } catch (err) {
      if (err instanceof ApiRequestError) {
        if (err.fieldErrors) setErrors(err.fieldErrors);
        toast.error(err.message);
      } else {
        toast.error("Failed to update business profile.");
      }
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <ProfileCompletionCard
        completionPercentage={profile.completionPercentage}
        missingFields={profile.missingFields}
        status={profile.status}
      />

      {/* Brand Identity */}
      <div className="rounded-2xl border border-border bg-card p-5 sm:p-6 space-y-5">
        <div>
          <h2 className="font-heading font-600 text-lg text-foreground">
            Brand Identity
          </h2>
          <p className="text-xs text-muted-foreground mt-0.5">
            Information shown to professionals when reviewing your requirements.
          </p>
        </div>

        <div className="max-w-xs">
          <Label className="mb-2 block">Business Logo</Label>
          <ImageUpload
            value={form.logoUrl}
            onChange={(url) => updateField("logoUrl", url)}
            label="Upload business logo"
          />
          {errors.logoUrl && (
            <p className="text-xs text-destructive mt-1">{errors.logoUrl[0]}</p>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="bp-name">Business Name *</Label>
            <Input
              id="bp-name"
              value={form.businessName}
              onChange={(e) => updateField("businessName", e.target.value)}
              className="mt-1.5"
            />
            {errors.businessName && (
              <p className="text-xs text-destructive mt-1">{errors.businessName[0]}</p>
            )}
          </div>

          <div>
            <Label htmlFor="bp-type">Business Type</Label>
            <select
              id="bp-type"
              value={form.businessType}
              onChange={(e) => updateField("businessType", e.target.value)}
              className="mt-1.5 flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-xs focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            >
              <option value="">Select business type</option>
              {BUSINESS_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <Label htmlFor="bp-tagline">Tagline</Label>
          <Input
            id="bp-tagline"
            value={form.tagline}
            onChange={(e) => updateField("tagline", e.target.value)}
            placeholder="e.g. Sustainable skincare crafted in India"
            className="mt-1.5"
          />
        </div>

        <div>
          <Label htmlFor="bp-about">About Your Business</Label>
          <Textarea
            id="bp-about"
            value={form.about}
            onChange={(e) => updateField("about", e.target.value)}
            placeholder="Describe your brand, audience, and the collaborations you run..."
            className="mt-1.5 min-h-[96px]"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <Label htmlFor="bp-country">Country *</Label>
            <Input
              id="bp-country"
              value={form.country}
              onChange={(e) => updateField("country", e.target.value)}
              className="mt-1.5"
            />
            {errors.country && (
              <p className="text-xs text-destructive mt-1">{errors.country[0]}</p>
            )}
          </div>
          <div>
            <Label htmlFor="bp-state">State *</Label>
            <Input
              id="bp-state"
              value={form.state}
              onChange={(e) => updateField("state", e.target.value)}
              className="mt-1.5"
            />
            {errors.state && (
              <p className="text-xs text-destructive mt-1">{errors.state[0]}</p>
            )}
          </div>
          <div>
            <Label htmlFor="bp-city">City *</Label>
            <Input
              id="bp-city"
              value={form.city}
              onChange={(e) => updateField("city", e.target.value)}
              className="mt-1.5"
            />
            {errors.city && (
              <p className="text-xs text-destructive mt-1">{errors.city[0]}</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <Label htmlFor="bp-website">Website URL</Label>
            <Input
              id="bp-website"
              type="url"
              value={form.websiteUrl}
              onChange={(e) => updateField("websiteUrl", e.target.value)}
              placeholder="https://yourbrand.com"
              className="mt-1.5"
            />
            {errors.websiteUrl && (
              <p className="text-xs text-destructive mt-1">{errors.websiteUrl[0]}</p>
            )}
          </div>
          <div>
            <Label htmlFor="bp-insta">Instagram / Social</Label>
            <Input
              id="bp-insta"
              value={form.instagramOrWebsite}
              onChange={(e) => updateField("instagramOrWebsite", e.target.value)}
              placeholder="@yourbrand"
              className="mt-1.5"
            />
          </div>
          <div>
            <Label htmlFor="bp-linkedin">LinkedIn URL</Label>
            <Input
              id="bp-linkedin"
              type="url"
              value={form.linkedinUrl}
              onChange={(e) => updateField("linkedinUrl", e.target.value)}
              placeholder="https://linkedin.com/company/..."
              className="mt-1.5"
            />
            {errors.linkedinUrl && (
              <p className="text-xs text-destructive mt-1">{errors.linkedinUrl[0]}</p>
            )}
          </div>
        </div>
      </div>

      {/* Industry & Hiring Preferences */}
      <div className="rounded-2xl border border-border bg-card p-5 sm:p-6 space-y-5">
        <div>
          <h2 className="font-heading font-600 text-lg text-foreground">
            Industry & Hiring Preferences
          </h2>
          <p className="text-xs text-muted-foreground mt-0.5">
            Helps match your requirements with the right professionals on WeColax.
          </p>
        </div>

        <div>
          <Label>Industry Categories *</Label>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mt-2">
            {BUSINESS_CATEGORIES.map((cat) => (
              <label
                key={cat}
                className="flex items-center gap-2 text-xs p-2.5 rounded-lg border border-border hover:bg-muted/60 cursor-pointer transition-colors min-h-[44px]"
              >
                <Checkbox
                  checked={form.category.includes(cat)}
                  onCheckedChange={() => toggleItem("category", cat)}
                />
                {cat}
              </label>
            ))}
          </div>
          {form.category.includes("Other") && (
            <Input
              value={form.categoryOther}
              onChange={(e) => updateField("categoryOther", e.target.value)}
              placeholder="Specify your category"
              className="mt-2"
            />
          )}
          {errors.category && (
            <p className="text-xs text-destructive mt-1">{errors.category[0]}</p>
          )}
        </div>

        <div>
          <Label>Services & Content Needed</Label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-2">
            {BUSINESS_CONTENT_TYPES.map((type) => (
              <label
                key={type}
                className="flex items-center gap-2 text-xs p-2.5 rounded-lg border border-border hover:bg-muted/60 cursor-pointer transition-colors min-h-[44px]"
              >
                <Checkbox
                  checked={form.contentNeeded.includes(type)}
                  onCheckedChange={() => toggleItem("contentNeeded", type)}
                />
                {type}
              </label>
            ))}
          </div>
          {form.contentNeeded.includes("Other") && (
            <Input
              value={form.contentNeededOther}
              onChange={(e) => updateField("contentNeededOther", e.target.value)}
              placeholder="Specify service needed"
              className="mt-2"
            />
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="bp-budget">Typical Budget</Label>
            <Input
              id="bp-budget"
              value={form.monthlyBudget}
              onChange={(e) => updateField("monthlyBudget", e.target.value)}
              placeholder="e.g. ₹15,000 - ₹50,000"
              className="mt-1.5"
            />
          </div>
          <div>
            <Label htmlFor="bp-frequency">Collaboration Frequency</Label>
            <select
              id="bp-frequency"
              value={form.frequency}
              onChange={(e) => updateField("frequency", e.target.value)}
              className="mt-1.5 flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-xs focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            >
              <option value="">Select frequency</option>
              {CONTENT_FREQUENCY_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Private Account Contact */}
      <div className="rounded-2xl border border-border bg-card p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2">
          <Lock className="w-4 h-4 text-muted-foreground" />
          <h2 className="font-heading font-600 text-lg text-foreground">
            Private Account Contact
          </h2>
        </div>
        <p className="text-xs text-muted-foreground">
          Private to your account for WeColax support and verification — never shown publicly.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <Label htmlFor="bp-contact">Primary Contact Name</Label>
            <Input
              id="bp-contact"
              value={form.contactName}
              onChange={(e) => updateField("contactName", e.target.value)}
              placeholder="Your name"
              className="mt-1.5"
            />
          </div>
          <div>
            <Label htmlFor="bp-whatsapp">WhatsApp / Phone *</Label>
            <Input
              id="bp-whatsapp"
              type="tel"
              value={form.whatsapp}
              onChange={(e) => updateField("whatsapp", e.target.value)}
              className="mt-1.5"
            />
            {errors.whatsapp && (
              <p className="text-xs text-destructive mt-1">{errors.whatsapp[0]}</p>
            )}
          </div>
          <div>
            <Label htmlFor="bp-email">Verified Email</Label>
            <Input
              id="bp-email"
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
              Saving changes...
            </>
          ) : (
            <>
              <Save className="w-4 h-4 mr-2" />
              Save Business Profile
            </>
          )}
        </Button>
      </div>
    </form>
  );
}

export function BusinessProfileView() {
  const { data: profile, isLoading, isError } = useBusinessProfileQuery();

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
        Could not load business profile. Please refresh and try again.
      </div>
    );
  }

  return <BusinessProfileForm profile={profile} />;
}
