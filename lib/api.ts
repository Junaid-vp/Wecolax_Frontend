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

export type BudgetType = "FIXED" | "HOURLY" | "NEGOTIABLE";
export type RequirementStatus =
  | "DRAFT"
  | "OPEN"
  | "PAUSED"
  | "IN_PROGRESS"
  | "COMPLETED"
  | "CLOSED";
export type RequestStatus = "PENDING" | "ACCEPTED" | "REJECTED";

export interface RequirementItem {
  id: string;
  createdAt: string;
  updatedAt: string;
  businessId: string;
  title: string;
  description: string;
  category: string;
  skills: string[];
  deliverables: string;
  budget: string;
  budgetType: BudgetType;
  maxRevisions: number;
  deadline: string | null;
  experienceLevel: ExperienceLevel | null;
  status: RequirementStatus;
  _count?: { workRequests: number };
}

export interface DiscoverRequirementItem {
  id: string;
  createdAt: string;
  title: string;
  description: string;
  category: string;
  skills: string[];
  deliverables: string;
  budget: string;
  budgetType: BudgetType;
  maxRevisions: number;
  deadline: string | null;
  experienceLevel: ExperienceLevel | null;
  status: RequirementStatus;
  business: {
    id: string;
    businessName: string;
    logoUrl: string | null;
    tagline: string | null;
    city: string;
    country: string;
    status: string;
  };
  requestCount: number;
  myRequest: {
    id: string;
    status: RequestStatus;
    conversationId: string | null;
  } | null;
}

export interface WorkRequestItem {
  id: string;
  createdAt: string;
  requirementId: string;
  creatorId: string;
  proposalMessage: string;
  proposedPrice: string;
  deliveryTimeline: string;
  revisionsIncluded: number;
  status: RequestStatus;
}

export interface ChatMessage {
  id: string;
  createdAt: string;
  conversationId: string;
  senderRole: UserRole;
  senderId: string;
  content: string;
  attachmentUrl: string | null;
  attachmentType: string | null;
  readAt: string | null;
}

export interface ChatConversation {
  id: string;
  status: RequestStatus;
  lastMessageAt: string;
  createdAt: string;
  requirement: {
    id: string;
    title: string;
    category: string;
    budget: string;
    budgetType: BudgetType;
    maxRevisions: number;
    status: RequirementStatus;
  };
  workRequest: WorkRequestItem;
  counterpart: {
    id: string;
    role: UserRole;
    name: string;
    subtitle: string;
    avatarUrl: string | null;
    city: string;
    country: string;
    online: boolean;
    lastSeenAt: string | null;
  };
  lastMessage: ChatMessage | null;
  unreadCount: number;
}

export interface ConversationDetail {
  id: string;
  status: RequestStatus;
  businessId: string;
  creatorId: string;
  requirement: {
    id: string;
    title: string;
    category: string;
    deliverables: string;
    budget: string;
    budgetType: BudgetType;
    maxRevisions: number;
    status: RequirementStatus;
  };
  workRequest: WorkRequestItem;
  messages: ChatMessage[];
}

export type CreatorPublicShowcase = Omit<
  CreatorProfile,
  "whatsapp" | "email" | "completionPercentage" | "missingFields" | "createdAt"
>;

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

// ============================================================
// REQUIREMENTS & WORK REQUESTS
// ============================================================

export async function createRequirement(payload: Record<string, unknown>) {
  const res = await requestJson<ApiResponse<RequirementItem>>(
    "/api/requirements",
    "POST",
    payload
  );
  return res.data!;
}

export async function fetchMyRequirements(): Promise<RequirementItem[]> {
  const res = await requestJson<ApiResponse<RequirementItem[]>>(
    "/api/requirements/mine",
    "GET"
  );
  return res.data!;
}

export async function updateRequirement(
  id: string,
  payload: Record<string, unknown>
): Promise<RequirementItem> {
  const res = await requestJson<ApiResponse<RequirementItem>>(
    `/api/requirements/${id}`,
    "PATCH",
    payload
  );
  return res.data!;
}

export async function discoverRequirements(filters?: {
  q?: string;
  category?: string;
  experienceLevel?: string;
}): Promise<DiscoverRequirementItem[]> {
  const params = new URLSearchParams();
  if (filters?.q) params.set("q", filters.q);
  if (filters?.category && filters.category !== "ALL") {
    params.set("category", filters.category);
  }
  if (filters?.experienceLevel && filters.experienceLevel !== "ALL") {
    params.set("experienceLevel", filters.experienceLevel);
  }
  const qs = params.toString();
  const res = await requestJson<ApiResponse<DiscoverRequirementItem[]>>(
    `/api/requirements/discover${qs ? `?${qs}` : ""}`,
    "GET"
  );
  return res.data!;
}

export async function submitWorkRequest(
  requirementId: string,
  payload: {
    proposalMessage: string;
    proposedPrice: string;
    deliveryTimeline: string;
  }
) {
  const res = await requestJson<
    ApiResponse<{ workRequest: WorkRequestItem; conversationId: string }>
  >(`/api/requirements/${requirementId}/request`, "POST", payload);
  return res.data!;
}

// ============================================================
// CHAT & REQUEST ACCEPTANCE
// ============================================================

export async function fetchConversations(): Promise<ChatConversation[]> {
  const res = await requestJson<ApiResponse<ChatConversation[]>>(
    "/api/chat/conversations",
    "GET"
  );
  return res.data!;
}

export async function fetchConversationMessages(
  conversationId: string
): Promise<ConversationDetail> {
  const res = await requestJson<ApiResponse<ConversationDetail>>(
    `/api/chat/conversations/${conversationId}/messages`,
    "GET"
  );
  return res.data!;
}

export async function respondToWorkRequest(
  conversationId: string,
  action: "ACCEPT" | "REJECT"
) {
  return requestJson<ApiResponse>(
    `/api/chat/conversations/${conversationId}/respond`,
    "POST",
    { action }
  );
}

export async function sendChatMessage(
  conversationId: string,
  payload: {
    content?: string;
    attachmentUrl?: string;
    attachmentType?: string;
  }
): Promise<ChatMessage> {
  const res = await requestJson<ApiResponse<ChatMessage>>(
    `/api/chat/conversations/${conversationId}/messages`,
    "POST",
    payload
  );
  return res.data!;
}

export async function markConversationRead(conversationId: string) {
  return requestJson<ApiResponse>(
    `/api/chat/conversations/${conversationId}/read`,
    "POST",
    {}
  );
}

export async function fetchCreatorPublicShowcase(
  creatorId: string
): Promise<CreatorPublicShowcase> {
  const res = await requestJson<ApiResponse<CreatorPublicShowcase>>(
    `/api/chat/creators/${creatorId}/public`,
    "GET"
  );
  return res.data!;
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
