import { z } from "zod";

// ============================================================
// SHARED VALIDATION HELPERS
// ============================================================

const phoneSchema = z
  .string()
  .min(1, "Phone number is required")
  .regex(
    /^[+]?[\d\s\-()]{7,20}$/,
    "Please enter a valid phone number"
  );

const emailSchema = z
  .string()
  .min(1, "Email is required")
  .email("Please enter a valid email address");

// ============================================================
// BUSINESS REGISTRATION SCHEMA
// ============================================================

export const businessRegistrationSchema = z.object({
  // Required
  businessName: z
    .string()
    .min(1, "Business name is required")
    .max(200, "Business name is too long"),
  category: z
    .array(z.string())
    .min(1, "Select at least one business category"),
  categoryOther: z.string().optional().default(""),
  country: z.string().min(1, "Country is required"),
  state: z.string().min(1, "State is required"),
  city: z
    .string()
    .min(1, "City is required")
    .max(100, "City name is too long"),
  instagramOrWebsite: z.string().optional().default(""),
  contentNeeded: z.array(z.string()).optional().default([]),
  contentNeededOther: z.string().optional().default(""),
  whatsapp: phoneSchema,
  email: emailSchema,

  // Optional
  logoUrl: z.string().url().optional().or(z.literal("")),
  monthlyBudget: z.string().optional().default(""),
  frequency: z.union([z.enum(["ONE_TIME", "MONTHLY", "REGULARLY"]), z.literal("")]).optional(),
  feedback: z.string().max(1000, "Feedback is too long").optional().default(""),
}).refine(
  (data) => {
    if (data.category.includes("Other") && !data.categoryOther?.trim()) {
      return false;
    }
    return true;
  },
  {
    message: "Please specify your business category",
    path: ["categoryOther"],
  }
).refine(
  (data) => {
    if (data.contentNeeded.includes("Other") && !data.contentNeededOther?.trim()) {
      return false;
    }
    return true;
  },
  {
    message: "Please specify the content type",
    path: ["contentNeededOther"],
  }
);

export type BusinessRegistrationInput = z.infer<typeof businessRegistrationSchema>;

// ============================================================
// CREATOR REGISTRATION SCHEMA
// ============================================================

export const creatorRegistrationSchema = z.object({
  // Required
  fullName: z
    .string()
    .min(1, "Full name is required")
    .max(200, "Name is too long"),
  country: z.string().min(1, "Country is required"),
  state: z.string().min(1, "State is required"),
  city: z
    .string()
    .min(1, "City is required")
    .max(100, "City name is too long"),
  instagramOrPortfolio: z
    .string()
    .min(1, "Instagram or portfolio link is required"),
  createsContent: z
    .array(z.string())
    .min(1, "Select at least one content type"),
  createsContentOther: z.string().optional().default(""),
  startingPrice: z.string().optional().default(""),
  whatsapp: z.union([phoneSchema, z.literal("")]).optional().default(""),
  email: emailSchema,

  // Optional
  profilePhotoUrl: z.string().url().optional().or(z.literal("")),
  portfolioLink: z.string().optional().default(""),
  languages: z.array(z.string()).optional().default([]),
  experienceLevel: z.union([z.enum(["BEGINNER", "INTERMEDIATE", "PROFESSIONAL"]), z.literal("")]).optional(),
  feedback: z.string().max(1000, "Feedback is too long").optional().default(""),
}).refine(
  (data) => {
    if (data.createsContent.includes("Other") && !data.createsContentOther?.trim()) {
      return false;
    }
    return true;
  },
  {
    message: "Please specify the content type",
    path: ["createsContentOther"],
  }
);

export type CreatorRegistrationInput = z.infer<typeof creatorRegistrationSchema>;
