const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:3005"
).replace(/\/$/, "");

export type UserRole = "business" | "creator";
export type AvailabilityStatus = "AVAILABLE" | "BUSY" | "OPEN_TO_OFFERS";
export type ContentFrequency = "ONE_TIME" | "MONTHLY" | "REGULARLY";
export type ExperienceLevel = "BEGINNER" | "INTERMEDIATE" | "PROFESSIONAL";

export interface AuthUser {
  id: string;
  email: string;
  role: UserRole;
  name: string;
  status: string;
  avatarUrl: string | null;
  city: string;
  country: string;
}

export interface PortfolioItem {
  id: string;
  createdAt: string;
  updatedAt: string;
  creatorId: string;
  title: string;
  description: string | null;
  category: string;
  imageUrl: string | null;
  projectUrl: string | null;
  isPublic: boolean;
}

export interface BusinessProfile {
  id: string;
  createdAt: string;
  businessName: string;
  tagline: string | null;
  about: string | null;
  businessType: string | null;
  contactName: string | null;
  category: string[];
  categoryOther: string | null;
  country: string;
  state: string;
  city: string;
  instagramOrWebsite: string;
  websiteUrl: string | null;
  linkedinUrl: string | null;
  contentNeeded: string[];
  contentNeededOther: string | null;
  whatsapp: string;
  email: string;
  logoUrl: string | null;
  monthlyBudget: string | null;
  frequency: ContentFrequency | null;
  status: string;
  completionPercentage: number;
  missingFields: string[];
}

export interface CreatorProfile {
  id: string;
  createdAt: string;
  fullName: string;
  displayName: string | null;
  headline: string | null;
  about: string | null;
  country: string;
  state: string;
  city: string;
  instagramOrPortfolio: string;
  createsContent: string[];
  createsContentOther: string | null;
  skills: string[];
  startingPrice: string;
  whatsapp: string;
  email: string;
  profilePhotoUrl: string | null;
  portfolioLink: string | null;
  websiteUrl: string | null;
  linkedinUrl: string | null;
  languages: string[];
  experienceLevel: ExperienceLevel | null;
  availability: AvailabilityStatus;
  status: string;
  portfolioItems: PortfolioItem[];
  completionPercentage: number;
  missingFields: string[];
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  message?: string;
  error?: string;
  fieldErrors?: Record<string, string[]>;
  errors?: Record<string, string[]>;
  id?: string;
  data?: T;
}

export interface CommunityStats {
  creatorCount: number;
  businessCount: number;
}

export class ApiRequestError extends Error {
  status: number;
  fieldErrors?: Record<string, string[]>;

  constructor(
    message: string,
    status = 400,
    fieldErrors?: Record<string, string[]>
  ) {
    super(message);
    this.name = "ApiRequestError";
    this.status = status;
    this.fieldErrors = fieldErrors;
  }
}

async function requestJson<TResponse extends ApiResponse>(
  path: string,
  method: "GET" | "POST" | "PATCH" | "DELETE",
  body?: unknown
): Promise<TResponse> {
  const res = await fetch(`${API_BASE_URL}${path}`, {
    method,
    headers: body !== undefined ? { "Content-Type": "application/json" } : undefined,
    credentials: "include",
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  const data = (await res.json()) as TResponse;
  if (!res.ok || !data.success) {
    throw new ApiRequestError(
      data.error || "Something went wrong. Please try again.",
      res.status,
      data.fieldErrors || data.errors
    );
  }

  return data;
}

export async function sendOtp(payload: {
  email: string;
  turnstileToken: string | null;
}) {
  return requestJson<ApiResponse>("/api/otp/send", "POST", payload);
}

export async function registerBusiness(payload: Record<string, unknown>) {
  return requestJson<ApiResponse & { user?: AuthUser }>(
    "/api/business/register",
    "POST",
    payload
  );
}

export async function registerCreator(payload: Record<string, unknown>) {
  return requestJson<ApiResponse & { user?: AuthUser }>(
    "/api/creator/register",
    "POST",
    payload
  );
}

export async function requestLoginOtp(payload: { email: string }) {
  return requestJson<ApiResponse & { availableRoles: UserRole[] }>(
    "/api/auth/send-otp",
    "POST",
    payload
  );
}

export async function verifyLoginOtp(payload: {
  email: string;
  otpCode: string;
  role?: UserRole;
}) {
  return requestJson<ApiResponse & { user: AuthUser }>(
    "/api/auth/verify-otp",
    "POST",
    payload
  );
}

export async function fetchCurrentUser(): Promise<AuthUser | null> {
  const res = await fetch(`${API_BASE_URL}/api/auth/me`, {
    method: "GET",
    credentials: "include",
  });

  if (res.status === 401) {
    return null;
  }

  const data = (await res.json()) as ApiResponse & { user?: AuthUser };
  if (!res.ok || !data.success || !data.user) {
    return null;
  }

  return data.user;
}

export async function logoutUser() {
  return requestJson<ApiResponse>("/api/auth/logout", "POST", {});
}

export async function fetchBusinessProfile(): Promise<BusinessProfile> {
  const res = await requestJson<ApiResponse<BusinessProfile>>(
    "/api/business/profile",
    "GET"
  );
  return res.data!;
}

export async function updateBusinessProfile(
  payload: Record<string, unknown>
): Promise<BusinessProfile> {
  const res = await requestJson<ApiResponse<BusinessProfile>>(
    "/api/business/profile",
    "PATCH",
    payload
  );
  return res.data!;
}

export async function fetchCreatorProfile(): Promise<CreatorProfile> {
  const res = await requestJson<ApiResponse<CreatorProfile>>(
    "/api/creator/profile",
    "GET"
  );
  return res.data!;
}

export async function updateCreatorProfile(
  payload: Record<string, unknown>
): Promise<CreatorProfile> {
  const res = await requestJson<ApiResponse<CreatorProfile>>(
    "/api/creator/profile",
    "PATCH",
    payload
  );
  return res.data!;
}

export async function createPortfolioItem(payload: {
  title: string;
  description?: string;
  category: string;
  imageUrl?: string;
  projectUrl?: string;
  isPublic?: boolean;
}): Promise<PortfolioItem> {
  const res = await requestJson<ApiResponse<PortfolioItem>>(
    "/api/creator/portfolio",
    "POST",
    payload
  );
  return res.data!;
}

export async function updatePortfolioItem(
  id: string,
  payload: Partial<{
    title: string;
    description: string;
    category: string;
    imageUrl: string;
    projectUrl: string;
    isPublic: boolean;
  }>
): Promise<PortfolioItem> {
  const res = await requestJson<ApiResponse<PortfolioItem>>(
    `/api/creator/portfolio/${id}`,
    "PATCH",
    payload
  );
  return res.data!;
}

export async function deletePortfolioItem(id: string) {
  return requestJson<ApiResponse>(`/api/creator/portfolio/${id}`, "DELETE");
}

export async function fetchCommunityStats(): Promise<CommunityStats | null> {
  try {
    const res = await fetch(`${API_BASE_URL}/api/community/stats`, {
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(3000),
    });
    if (!res.ok) return null;
    const json = (await res.json()) as ApiResponse<CommunityStats>;
    return json.success && json.data ? json.data : null;
  } catch {
    return null;
  }
}
