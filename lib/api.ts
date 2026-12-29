export const API_BASE_URL = (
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
    isVerified?: boolean;
  };
  requestCount: number;
  myInvite?: {
    id: string;
    message: string;
    createdAt: string;
  } | null;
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

export type MessageType =
  | "TEXT"
  | "SYSTEM_AGREEMENT"
  | "SYSTEM_PAYMENT"
  | "SYSTEM_PROJECT"
  | "SYSTEM_DELIVERY"
  | "SYSTEM_REVISION"
  | "SYSTEM_DISPUTE";

export type AgreementStatus =
  | "BRAND_APPROVED"
  | "PAYMENT_SECURED"
  | "ACTIVE"
  | "CANCELLED"
  | "COMPLETED"
  | "DISPUTED";

export type PaymentStatus =
  | "PENDING"
  | "ORDER_CREATED"
  | "SECURED"
  | "RELEASE_PENDING"
  | "RELEASED"
  | "REFUND_PENDING"
  | "REFUNDED"
  | "FAILED"
  | "DISPUTED";

export type ProjectStatus =
  | "IN_PROGRESS"
  | "SUBMITTED_FOR_REVIEW"
  | "REVISION_REQUESTED"
  | "COMPLETED"
  | "CANCELLED"
  | "DISPUTED";

export type DisputeStatus =
  | "OPEN"
  | "UNDER_REVIEW"
  | "RESOLVED_REFUND_BRAND"
  | "RESOLVED_RELEASE_CREATOR"
  | "RESOLVED_SPLIT"
  | "CLOSED";

export interface AgreementPaymentSummary {
  id: string;
  status: PaymentStatus;
  provider: string;
  amountPaise: number;
  currency?: string;
  paidAt?: string | null;
  clearanceEndsAt?: string | null;
  releasedAt?: string | null;
  refundedAt?: string | null;
}

export interface ConversationProjectSummary {
  id: string;
  status: ProjectStatus;
  deadline?: string;
  revisionsIncluded: number;
  revisionsUsed: number;
  currentVersion: number;
  reviewDueAt?: string | null;
  completedAt?: string | null;
}

export interface ChatAgreementSummary {
  id: string;
  version?: number;
  title?: string;
  deliverables?: string;
  acceptanceCriteria?: string | null;
  agreedAmountPaise: number;
  currency?: string;
  revisionsIncluded: number;
  deadline: string;
  reviewWindowDays?: number;
  termsVersion?: string;
  brandAcceptedAt?: string;
  creatorAcceptedAt?: string | null;
  status: AgreementStatus;
  cancelledReason?: string | null;
  payment: AgreementPaymentSummary | null;
  project: ConversationProjectSummary | null;
}

export interface ChatMessage {
  id: string;
  createdAt: string;
  conversationId: string;
  senderRole: UserRole | "system";
  senderId: string;
  type?: MessageType;
  content: string;
  attachmentUrl: string | null;
  attachmentType: string | null;
  metadata?: Record<string, unknown> | null;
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
    deliverables?: string;
    budget: string;
    budgetType: BudgetType;
    maxRevisions: number;
    deadline?: string | null;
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
    isVerified?: boolean;
  };
  lastMessage: ChatMessage | null;
  latestAgreement?: ChatAgreementSummary | null;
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
    deadline?: string | null;
    status: RequirementStatus;
  };
  workRequest: WorkRequestItem;
  agreements?: ChatAgreementSummary[];
  messages: ChatMessage[];
}

export interface TermsClause {
  heading: string;
  body: string;
}

export interface TermsDocument {
  version: string;
  role: UserRole;
  title: string;
  subtitle: string;
  clauses: TermsClause[];
  hash: string;
}

export interface TermsPayload {
  version: string;
  business: TermsDocument;
  creator: TermsDocument;
}

export interface DeliverableVaultFile {
  index: number;
  originalName: string;
  mimeType: string;
  sizeBytes: number;
  downloadUrl: string | null;
}

export interface DeliverableLinkDomain {
  label: string;
  host: string;
  kind: string;
}

export interface UnlockedDeliverableLink extends DeliverableLinkDomain {
  url: string;
}

export interface ProjectDeliverableItem {
  id: string;
  createdAt: string;
  projectId: string;
  version: number;
  deliveryNote: string;
  reviewExpiresAt: string | null;
  isReviewExpired: boolean;
  firstViewedAt: string | null;
  isFinalApproved: boolean;
  approvedAt: string | null;
  approvalProofHash: string | null;
  vaultFiles: DeliverableVaultFile[];
  linkDomains: DeliverableLinkDomain[];
  unlockedLinks: UnlockedDeliverableLink[] | null;
}

export interface ProjectRevisionItem {
  id: string;
  createdAt: string;
  projectId: string;
  deliverableId: string;
  revisionNumber: number;
  instructions: string;
  previousDeadline: string;
  extendedDeadline: string;
}

export interface ProjectDisputeItem {
  id: string;
  createdAt: string;
  updatedAt: string;
  raisedByRole: string;
  reason: string;
  evidenceNotes: string;
  status: DisputeStatus;
  resolutionNote: string | null;
  resolvedAt: string | null;
}

export interface ProjectDetailItem {
  id: string;
  createdAt: string;
  updatedAt: string;
  conversationId: string;
  agreementId: string;
  requirementId: string;
  status: ProjectStatus;
  deadline: string;
  revisionsIncluded: number;
  revisionsUsed: number;
  currentVersion: number;
  reviewDueAt: string | null;
  startedAt: string;
  completedAt: string | null;
  requirement: {
    id: string;
    title: string;
    category: string;
    budget: string;
  };
  agreement: {
    id: string;
    version: number;
    title: string;
    deliverables: string;
    acceptanceCriteria: string | null;
    agreedAmountPaise: number;
    currency: string;
    revisionsIncluded: number;
    reviewWindowDays: number;
    termsVersion: string;
    brandAcceptedAt: string;
    creatorAcceptedAt: string | null;
    status: AgreementStatus;
    payment: AgreementPaymentSummary | null;
  };
  business: {
    id: string;
    businessName: string;
    logoUrl: string | null;
    city: string;
    country: string;
  };
  creator: {
    id: string;
    fullName: string;
    displayName: string | null;
    headline: string | null;
    profilePhotoUrl: string | null;
    city: string;
    country: string;
  };
  deliverables: ProjectDeliverableItem[];
  revisions: ProjectRevisionItem[];
  disputes: ProjectDisputeItem[];
  reviews?: ProjectReviewItem[];
}

export interface ProtectedReviewViewerPayload {
  deliverableId: string;
  projectId: string;
  projectTitle: string;
  version: number;
  deliveryNote: string;
  isFinalApproved: boolean;
  reviewExpiresAt: string | null;
  firstViewedAt: string | null;
  watermarkText: string;
  mediaPreviews: Array<{
    index: number;
    originalName: string;
    mimeType: string;
    sizeBytes: number;
    streamUrl: string;
  }>;
  embedPreviews: Array<{
    label: string;
    host: string;
    kind: string;
    embedSupported: boolean;
    embedUrl: string | null;
    unlockedOriginalUrl: string | null;
  }>;
}

export interface PaymentOrderPayload {
  mode: "razorpay" | "demo";
  keyId: string | null;
  orderId: string;
  amountPaise: number;
  currency: string;
  agreementId: string;
}

export type CreatorPublicShowcase = Omit<
  CreatorProfile,
  "whatsapp" | "email" | "completionPercentage" | "missingFields" | "createdAt"
> & {
  ratingStats?: CreatorRatingStats;
};

export interface PublicCreatorReview {
  id: string;
  createdAt: string;
  rating: number;
  qualityRating: number | null;
  communicationRating: number | null;
  timelinessRating: number | null;
  comment: string;
  projectTitle: string;
  reviewerName: string;
  reviewerLogoUrl: string | null;
  reviewerCity: string;
}

export interface CreatorRatingStats {
  averageRating: number | null;
  reviewCount: number;
  reviews: PublicCreatorReview[];
}

export interface ProjectReviewItem {
  id: string;
  createdAt: string;
  projectId: string;
  reviewerRole: UserRole;
  reviewerId: string;
  revieweeRole: UserRole;
  revieweeId: string;
  rating: number;
  qualityRating: number | null;
  communicationRating: number | null;
  timelinessRating: number | null;
  comment: string;
}

export interface ProfessionalDiscoveryItem {
  id: string;
  name: string;
  fullName: string;
  displayName: string | null;
  headline: string | null;
  about: string | null;
  city: string;
  state: string;
  country: string;
  createsContent: string[];
  skills: string[];
  startingPrice: string;
  profilePhotoUrl: string | null;
  languages: string[];
  experienceLevel: ExperienceLevel | null;
  availability: AvailabilityStatus;
  isVerified?: boolean;
  portfolioItems: PortfolioItem[];
  averageRating: number | null;
  reviewCount: number;
  invitedRequirementIds: string[];
}

export interface CreatorWorkInviteItem {
  id: string;
  createdAt: string;
  message: string;
  business: {
    id: string;
    businessName: string;
    logoUrl: string | null;
    city: string;
    country: string;
  };
  requirement: {
    id: string;
    title: string;
    description: string;
    category: string;
    deliverables: string;
    budget: string;
    budgetType: BudgetType;
    maxRevisions: number;
    deadline: string | null;
    status: RequirementStatus;
  };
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

async function requestFormData<TResponse extends ApiResponse>(
  path: string,
  formData: FormData
): Promise<TResponse> {
  const res = await fetch(`${API_BASE_URL}${path}`, {
    method: "POST",
    credentials: "include",
    body: formData,
  });

  const data = (await res.json()) as TResponse;
  if (!res.ok || !data.success) {
    throw new ApiRequestError(
      data.error || "Upload failed. Please try again.",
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

// ============================================================
// AGREEMENTS, PAYMENT SECURED, PROJECTS & VAULT DELIVERY
// ============================================================

export async function fetchProjectTerms(): Promise<TermsPayload> {
  const res = await requestJson<ApiResponse<TermsPayload>>(
    "/api/projects/terms",
    "GET"
  );
  return res.data!;
}

export async function fetchConversationAgreement(
  conversationId: string
): Promise<ChatAgreementSummary | null> {
  const res = await requestJson<ApiResponse<ChatAgreementSummary | null>>(
    `/api/agreements/conversation/${conversationId}`,
    "GET"
  );
  return res.data ?? null;
}

export async function createWorkOnAgreement(payload: {
  conversationId: string;
  title: string;
  deliverables: string;
  acceptanceCriteria?: string;
  agreedAmountInr: number;
  deadline: string;
  revisionsIncluded: number;
  acceptedTerms: true;
}): Promise<ChatAgreementSummary> {
  const res = await requestJson<ApiResponse<ChatAgreementSummary>>(
    "/api/agreements",
    "POST",
    payload
  );
  return res.data!;
}

export async function creatorAcceptWorkStart(
  agreementId: string
): Promise<{ agreement: ChatAgreementSummary; project: ConversationProjectSummary }> {
  const res = await requestJson<
    ApiResponse<{
      agreement: ChatAgreementSummary;
      project: ConversationProjectSummary;
    }>
  >(`/api/agreements/${agreementId}/creator-accept`, "POST", {
    acceptedTerms: true,
  });
  return res.data!;
}

export async function cancelAgreementById(agreementId: string, reason: string) {
  const res = await requestJson<ApiResponse<ChatAgreementSummary>>(
    `/api/agreements/${agreementId}/cancel`,
    "POST",
    { reason }
  );
  return res.data!;
}

export async function createPaymentOrder(
  agreementId: string
): Promise<PaymentOrderPayload> {
  const res = await requestJson<ApiResponse<PaymentOrderPayload>>(
    "/api/payments/create-order",
    "POST",
    { agreementId }
  );
  return res.data!;
}

export async function verifyRazorpayPayment(payload: {
  agreementId: string;
  razorpayOrderId: string;
  razorpayPaymentId: string;
  razorpaySignature: string;
}) {
  return requestJson<ApiResponse>("/api/payments/verify", "POST", payload);
}

export async function completeDemoPayment(agreementId: string) {
  return requestJson<ApiResponse>("/api/payments/demo-complete", "POST", {
    agreementId,
  });
}

export async function fetchProjects(): Promise<ProjectDetailItem[]> {
  const res = await requestJson<ApiResponse<ProjectDetailItem[]>>(
    "/api/projects",
    "GET"
  );
  return res.data!;
}

export async function fetchProjectById(projectId: string): Promise<ProjectDetailItem> {
  const res = await requestJson<ApiResponse<ProjectDetailItem>>(
    `/api/projects/${projectId}`,
    "GET"
  );
  return res.data!;
}

export async function submitProjectDeliverable(
  projectId: string,
  payload: {
    deliveryNote: string;
    links: Array<{ label: string; url: string }>;
    files: File[];
  }
): Promise<ProjectDeliverableItem> {
  const fd = new FormData();
  fd.append("deliveryNote", payload.deliveryNote);
  fd.append("links", JSON.stringify(payload.links));
  for (const file of payload.files) {
    fd.append("files", file);
  }
  const res = await requestFormData<ApiResponse<ProjectDeliverableItem>>(
    `/api/projects/${projectId}/deliver`,
    fd
  );
  return res.data!;
}

export async function openProtectedReviewViewer(
  deliverableId: string
): Promise<ProtectedReviewViewerPayload> {
  const res = await requestJson<ApiResponse<ProtectedReviewViewerPayload>>(
    `/api/projects/review/${deliverableId}`,
    "GET"
  );
  return res.data!;
}

export async function renewDeliverableReviewWindow(projectId: string) {
  return requestJson<ApiResponse<{ reviewExpiresAt: string }>>(
    `/api/projects/${projectId}/renew-review`,
    "POST",
    {}
  );
}

export async function requestProjectRevision(
  projectId: string,
  instructions: string
) {
  return requestJson<ApiResponse>(
    `/api/projects/${projectId}/request-revision`,
    "POST",
    { instructions }
  );
}

export async function approveProjectDelivery(
  projectId: string,
  feedback?: string
) {
  return requestJson<
    ApiResponse<{ approvalProofHash: string; clearanceEndsAt: string }>
  >(`/api/projects/${projectId}/approve`, "POST", {
    confirmed: true,
    feedback: feedback || "",
  });
}

export async function raiseProjectDispute(
  projectId: string,
  payload: { reason: string; evidenceNotes: string }
) {
  return requestJson<ApiResponse>(`/api/projects/${projectId}/dispute`, "POST", payload);
}

// ============================================================
// REVIEWS & PROFESSIONALS DISCOVERY
// ============================================================

export async function submitProjectReview(
  projectId: string,
  payload: {
    rating: number;
    qualityRating?: number;
    communicationRating?: number;
    timelinessRating?: number;
    comment: string;
  }
): Promise<ProjectReviewItem> {
  const res = await requestJson<ApiResponse<ProjectReviewItem>>(
    `/api/reviews/projects/${projectId}`,
    "POST",
    payload
  );
  return res.data!;
}

export async function fetchCreatorReviews(
  creatorId: string
): Promise<CreatorRatingStats> {
  const res = await requestJson<ApiResponse<CreatorRatingStats>>(
    `/api/reviews/creators/${creatorId}`,
    "GET"
  );
  return res.data!;
}

export async function discoverProfessionals(filters?: {
  q?: string;
  category?: string;
  experienceLevel?: string;
  availability?: string;
}): Promise<ProfessionalDiscoveryItem[]> {
  const params = new URLSearchParams();
  if (filters?.q?.trim()) params.set("q", filters.q.trim());
  if (filters?.category && filters.category !== "ALL") {
    params.set("category", filters.category);
  }
  if (filters?.experienceLevel && filters.experienceLevel !== "ALL") {
    params.set("experienceLevel", filters.experienceLevel);
  }
  if (filters?.availability && filters.availability !== "ALL") {
    params.set("availability", filters.availability);
  }
  const qs = params.toString();
  const res = await requestJson<ApiResponse<ProfessionalDiscoveryItem[]>>(
    `/api/professionals${qs ? `?${qs}` : ""}`,
    "GET"
  );
  return res.data!;
}

export async function inviteCreatorToRequirement(payload: {
  requirementId: string;
  creatorId: string;
  message: string;
}) {
  return requestJson<ApiResponse>("/api/professionals/invite", "POST", payload);
}

export interface CreatorPayoutSummary {
  payoutStatus: string;
  razorpayAccountId: string | null;
  payoutAccountHolderName: string | null;
  payoutAccountLast4: string | null;
  payoutIfsc: string | null;
  payoutPanMasked: string | null;
  payoutBankName: string | null;
  payoutUpdatedAt: string | null;
}

export async function fetchCreatorPayoutSummary(): Promise<CreatorPayoutSummary> {
  const res = await requestJson<ApiResponse<CreatorPayoutSummary>>(
    "/api/payments/creator-payout",
    "GET"
  );
  return res.data!;
}

export async function setupCreatorPayoutAccount(payload: {
  accountHolderName: string;
  accountNumber: string;
  ifscCode: string;
  panNumber: string;
  bankName?: string;
}): Promise<CreatorPayoutSummary> {
  const res = await requestJson<ApiResponse<CreatorPayoutSummary>>(
    "/api/payments/creator-payout",
    "POST",
    payload
  );
  return res.data!;
}

export interface DashboardLedgerItem {
  id: string;
  createdAt: string;
  projectId: string | null;
  title: string;
  counterpartName: string;
  amountPaise: number;
  currency: string;
  provider: string;
  status: PaymentStatus;
  paidAt: string | null;
  clearanceEndsAt: string | null;
  releasedAt: string | null;
  refundedAt: string | null;
  razorpayPaymentId: string | null;
  razorpayTransferId: string | null;
  razorpayRefundId: string | null;
}

export interface BusinessDashboardSummary {
  role: "business";
  stats: {
    totalSpentPaise: number;
    paymentSecuredPaise: number;
    releasedPaise: number;
    refundedPaise: number;
    openRequirementsCount: number;
    activeProjectsCount: number;
    completedProjectsCount: number;
    pendingRequestsCount: number;
  };
  ledger: DashboardLedgerItem[];
}

export interface CreatorDashboardSummary {
  role: "creator";
  stats: {
    totalEarnedPaise: number;
    pendingReleasePaise: number;
    securedInProgressPaise: number;
    activeProjectsCount: number;
    completedProjectsCount: number;
    pendingInvitesCount: number;
    sentRequestsCount: number;
    averageRating: number | null;
    reviewCount: number;
    payoutStatus: string;
  };
  ledger: DashboardLedgerItem[];
}

export type DashboardSummaryPayload =
  | BusinessDashboardSummary
  | CreatorDashboardSummary;

export async function fetchDashboardSummary(): Promise<DashboardSummaryPayload> {
  const res = await requestJson<ApiResponse<DashboardSummaryPayload>>(
    "/api/projects/dashboard-summary",
    "GET"
  );
  return res.data!;
}

export async function releaseProjectPayout(projectId: string) {
  return requestJson<ApiResponse>(
    `/api/projects/${projectId}/release-payout`,
    "POST",
    {}
  );
}

export async function fetchMyWorkInvites(): Promise<CreatorWorkInviteItem[]> {
  const res = await requestJson<ApiResponse<CreatorWorkInviteItem[]>>(
    "/api/professionals/my-invites",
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
