// ============================================================
// BRAND & SITE CONSTANTS
// Change SITE_NAME here and it propagates everywhere:
// navbar, footer, meta tags, email templates, etc.
// ============================================================

export const SITE_NAME = "WeColax";
export const SITE_TAGLINE = "Create collaborate grow";
export const SITE_DESCRIPTION =
  "WeColax is a content marketplace built to make getting quality content simple. Connect with creative professionals for Instagram Reels, UGC, photography, and more.";
export const SITE_LONG_DESCRIPTION =
  "WECOLAX is a content marketplace built to make getting quality content simple. Businesses can post exactly what they need — from Instagram Reels and UGC videos to photography, property videos, event coverage and more — and connect with the right creative professionals based on their requirements, budget, location and deadline. At the same time, creators can discover paid content opportunities, showcase their work, manage bookings and grow their income. Businesses post what they need. Creators make it happen. WECOLAX brings them together. Create collaborate grow";

// ============================================================
// FORM OPTIONS
// ============================================================

export const BUSINESS_CATEGORIES = [
  "Restaurant",
  "Hotel",
  "Real Estate",
  "Fashion",
  "Beauty",
  "Retail",
  "Education",
  "Fitness",
  "Other",
] as const;

export const BUSINESS_CONTENT_TYPES = [
  "Reels",
  "UGC",
  "Photography",
  "Videography",
  "Editing",
  "Events",
  "Other",
] as const;

export const CREATOR_CONTENT_TYPES = [
  "Reels",
  "UGC",
  "Photography",
  "Videography",
  "Editing",
  "Voiceover",
  "Drone",
  "Other",
] as const;

export const CONTENT_FREQUENCY_OPTIONS = [
  { value: "ONE_TIME", label: "One-time" },
  { value: "MONTHLY", label: "Monthly" },
  { value: "REGULARLY", label: "Regularly" },
] as const;

export const EXPERIENCE_LEVEL_OPTIONS = [
  { value: "BEGINNER", label: "Beginner" },
  { value: "INTERMEDIATE", label: "Intermediate" },
  { value: "PROFESSIONAL", label: "Professional" },
] as const;

// ============================================================
// SOCIAL / CONTACT LINKS
// Update these when you have real URLs
// ============================================================

export const SOCIAL_LINKS = {
  instagram: "https://www.instagram.com/wecolax",
  linkedin: "https://www.linkedin.com/company/wecolax/posts/?feedView=all",
  email: "contact@wecolax.com",
  website: "https://wecolax.com",
} as const;

// ============================================================
// TEAM
// ============================================================

export const TEAM_MEMBERS = [
  {
    name: "Fuad Zaneen",
    role: "Founder / CEO / Product & Growth",
    image: "/team/fuad.jpg",
    imageClass: "object-top",
    linkedin: "https://www.linkedin.com/in/fuadzaneen/",
    instagram: "https://www.instagram.com/fuadspeaks",
  },
  {
    name: "Mohammed Junaid",
    role: "Co-Founder / CTO",
    image: "/team/junaid.jpg",
    imageClass: "object-top",
    linkedin: "https://www.linkedin.com/in/mohammed-junaid-vp/",
    instagram: "https://www.instagram.com/juxa1d",
  },
  {
    name: "Shaheem Afsal",
    role: "Co-Founder / COO & Finance",
    image: "/team/shaheem.jpg",
    imageClass: "object-top",
    linkedin: "https://www.linkedin.com/in/shaheem-afsal-51a845312/",
    instagram: "https://www.instagram.com/shahe.em._",
  },
] as const;
