import { API_BASE_URL, ApiRequestError } from "./api";

async function adminRequest<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const res = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
  });

  const body = (await res.json().catch(() => ({}))) as {
    success?: boolean;
    error?: string;
    message?: string;
    data?: T;
  };

  if (!res.ok) {
    throw new ApiRequestError(
      body.error || body.message || "Admin request failed.",
      res.status
    );
  }

  return body.data as T;
}

export interface AdminOverviewData {
  users: {
    totalCreators: number;
    pendingCreators: number;
    verifiedCreators: number;
    totalBusinesses: number;
    pendingBusinesses: number;
    verifiedBusinesses: number;
  };
  marketplace: {
    totalRequirements: number;
    openRequirements: number;
    totalConversations: number;
    totalMessages: number;
    activeProjects: number;
    completedProjects: number;
    openDisputes: number;
  };
  financials: {
    totalGmvPaise: number;
    totalPlatformFeePaise: number;
    securedPaise: number;
    releasePendingPaise: number;
    releasedPaise: number;
    refundedPaise: number;
  };
  recentLogs: AdminAuditLogItem[];
}

export interface PlatformSettingsData {
  id: string;
  updatedAt: string;
  platformFeePercent: number;
  minPlatformFeeInr: number;
  reviewWindowDays: number;
  clearanceHoldHours: number;
  autoReleaseEnabled: boolean;
}

export interface AdminCreatorItem {
  id: string;
  createdAt: string;
  lastSeenAt: string | null;
  fullName: string;
  displayName: string | null;
  headline: string | null;
  email: string;
  whatsapp: string;
  city: string;
  state: string;
  country: string;
  startingPrice: string;
  createsContent: string[];
  skills: string[];
  instagramOrPortfolio: string;
  profilePhotoUrl: string | null;
  status: string;
  isVerified: boolean;
  verifiedAt: string | null;
  payoutStatus: string;
  razorpayAccountId: string | null;
  payoutBankName: string | null;
  payoutAccountLast4: string | null;
  payoutIfsc: string | null;
  portfolioCount: number;
  projectsCount: number;
  workRequestsCount: number;
}

export interface AdminBusinessItem {
  id: string;
  createdAt: string;
  lastSeenAt: string | null;
  businessName: string;
  contactName: string | null;
  email: string;
  whatsapp: string;
  city: string;
  state: string;
  country: string;
  businessType: string | null;
  category: string[];
  instagramOrWebsite: string;
  logoUrl: string | null;
  monthlyBudget: string | null;
  status: string;
  isVerified: boolean;
  verifiedAt: string | null;
  requirementsCount: number;
  projectsCount: number;
}

export interface AdminPaymentItem {
  id: string;
  createdAt: string;
  status: string;
  provider: string;
  amountPaise: number;
  platformFeePaise: number;
  creatorPayoutPaise: number;
  razorpayOrderId: string | null;
  razorpayPaymentId: string | null;
  razorpayTransferId: string | null;
  razorpayRefundId: string | null;
  transferError: string | null;
  paidAt: string | null;
  clearanceEndsAt: string | null;
  releasedAt: string | null;
  refundedAt: string | null;
  business: { id: string; businessName: string; email: string };
  creator: {
    id: string;
    name: string;
    email: string;
    payoutStatus: string;
    razorpayAccountId: string | null;
  };
  agreementTitle: string;
  projectId: string | null;
  projectStatus: string | null;
}

export interface AdminDeliverableItem {
  id: string;
  version: number;
  notes: string;
  isFinalApproved: boolean;
  approvedAt: string | null;
  approvalProofHash: string | null;
  createdAt: string;
  firstViewedAt: string | null;
  files: Array<{
    name?: string;
    originalName?: string;
    url?: string;
    mimeType?: string;
    sizeBytes?: number;
  }>;
  unlockedLinks: Array<{ label: string; url: string }>;
}

export interface AdminChatSummary {
  id: string;
  status: string;
  createdAt: string;
  lastMessageAt: string;
  messagesCount: number;
  requirement: { id: string; title: string; status: string };
  business: {
    id: string;
    businessName: string;
    email: string;
    isVerified: boolean;
  };
  creator: {
    id: string;
    name: string;
    email: string;
    isVerified: boolean;
  };
  lastMessage: {
    content: string;
    type: string;
    senderRole: string;
    createdAt: string;
  } | null;
  latestProject: { id: string; status: string } | null;
  openDisputesCount: number;
  totalDisputesCount: number;
}

export interface AdminChatDetail {
  id: string;
  status: string;
  createdAt: string;
  requirement: {
    id: string;
    title: string;
    category: string;
    budget: string;
    status: string;
  };
  workRequest: {
    id: string;
    proposalMessage: string;
    proposedPrice: string | null;
    status: string;
    createdAt: string;
  };
  business: {
    id: string;
    businessName: string;
    contactName: string | null;
    email: string;
    whatsapp: string;
    isVerified: boolean;
    status: string;
  };
  creator: {
    id: string;
    name: string;
    email: string;
    whatsapp: string;
    isVerified: boolean;
    status: string;
  };
  messages: Array<{
    id: string;
    createdAt: string;
    senderRole: string;
    senderId: string;
    type: string;
    content: string;
    attachmentUrl: string | null;
    attachmentType: string | null;
    metadata: unknown;
    readAt: string | null;
  }>;
  agreements: Array<{
    id: string;
    version: number;
    title: string;
    status: string;
    agreedAmountPaise: number;
    platformFeePaise: number;
    creatorPayoutPaise: number;
    deadline: string;
    brandAcceptedAt: string;
    creatorAcceptedAt: string | null;
    paymentStatus: string | null;
  }>;
  projects: Array<{
    id: string;
    status: string;
    revisionsUsed: number;
    revisionsAllowed: number;
    deliverables: AdminDeliverableItem[];
    revisions: Array<{
      id: string;
      revisionNumber: number;
      instructions: string;
      createdAt: string;
    }>;
  }>;
  disputes: Array<{
    id: string;
    status: string;
    raisedByRole: string;
    reason: string;
    evidenceNotes: string;
    resolutionNote: string | null;
    createdAt: string;
    resolvedAt: string | null;
  }>;
}

export interface AdminDisputeItem {
  id: string;
  createdAt: string;
  status: string;
  raisedByRole: string;
  raisedById: string;
  reason: string;
  evidenceNotes: string;
  resolutionNote: string | null;
  resolvedAt: string | null;
  conversationId: string;
  agreement: {
    id: string;
    title: string;
    deliverables: string;
    agreedAmountPaise: number;
    platformFeePaise: number;
    creatorPayoutPaise: number;
    brandTermsHash: string;
    creatorTermsHash: string | null;
    status: string;
  };
  project: {
    id: string;
    status: string;
    revisionsUsed: number;
    revisionsAllowed: number;
    deliverables: AdminDeliverableItem[];
    revisions: Array<{
      id: string;
      revisionNumber: number;
      instructions: string;
      createdAt: string;
    }>;
  };
  messages: Array<{
    id: string;
    createdAt: string;
    senderRole: string;
    type: string;
    content: string;
    attachmentUrl: string | null;
    attachmentType: string | null;
  }>;
}

export interface AdminAuditLogItem {
  id: string;
  createdAt: string;
  action: string;
  targetType: string;
  targetId: string;
  summary: string;
  metadata?: unknown;
}

export interface AdminCreatorDetail {
  id: string;
  createdAt: string;
  lastSeenAt: string | null;
  fullName: string;
  displayName: string | null;
  headline: string | null;
  about: string | null;
  email: string;
  whatsapp: string;
  city: string;
  state: string;
  country: string;
  instagramOrPortfolio: string;
  portfolioLink: string | null;
  websiteUrl: string | null;
  linkedinUrl: string | null;
  createsContent: string[];
  createsContentOther: string | null;
  skills: string[];
  startingPrice: string;
  profilePhotoUrl: string | null;
  languages: string[];
  experienceLevel: string | null;
  availability: string;
  feedback: string | null;
  status: string;
  isVerified: boolean;
  verifiedAt: string | null;
  payoutStatus: string;
  razorpayAccountId: string | null;
  razorpayProductId: string | null;
  payoutAccountHolderName: string | null;
  payoutAccountLast4: string | null;
  payoutIfsc: string | null;
  payoutPanMasked: string | null;
  payoutBankName: string | null;
  payoutUpdatedAt: string | null;
  counts: {
    portfolioItems: number;
    projects: number;
    workRequests: number;
    conversations: number;
  };
  portfolioItems: Array<{
    id: string;
    title: string;
    category: string;
    description: string | null;
    imageUrl: string | null;
    projectUrl: string | null;
    isPublic: boolean;
  }>;
  recentProjects: Array<{
    id: string;
    status: string;
    title: string;
    businessName: string;
    agreedAmountPaise: number;
    creatorPayoutPaise: number;
    createdAt: string;
  }>;
}

export interface AdminBusinessDetail {
  id: string;
  createdAt: string;
  lastSeenAt: string | null;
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
  frequency: string | null;
  feedback: string | null;
  status: string;
  isVerified: boolean;
  verifiedAt: string | null;
  counts: {
    requirements: number;
    projects: number;
    conversations: number;
    workInvites: number;
  };
  requirements: Array<{
    id: string;
    title: string;
    category: string;
    budget: string;
    budgetType: string;
    status: string;
    requestsCount: number;
    createdAt: string;
  }>;
  recentProjects: Array<{
    id: string;
    status: string;
    title: string;
    creatorName: string;
    agreedAmountPaise: number;
    platformFeePaise: number;
    createdAt: string;
  }>;
}

export const adminLogin = (email: string, password: string) =>
  adminRequest<{ role: "admin"; email?: string | null }>("/api/admin/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });

export const adminLogout = () =>
  adminRequest<void>("/api/admin/auth/logout", { method: "POST" });

export const adminMe = () =>
  adminRequest<{ role: "admin" }>("/api/admin/auth/me");

export const getAdminOverview = () =>
  adminRequest<AdminOverviewData>("/api/admin/overview");

export const getAdminSettings = () =>
  adminRequest<PlatformSettingsData>("/api/admin/settings");

export const updateAdminSettings = (
  payload: Partial<
    Pick<
      PlatformSettingsData,
      | "platformFeePercent"
      | "minPlatformFeeInr"
      | "reviewWindowDays"
      | "clearanceHoldHours"
      | "autoReleaseEnabled"
    >
  >
) =>
  adminRequest<PlatformSettingsData>("/api/admin/settings", {
    method: "PATCH",
    body: JSON.stringify(payload),
  });

export const getAdminCreators = (params?: {
  status?: string;
  q?: string;
  verified?: string;
}) => {
  const qs = new URLSearchParams();
  if (params?.status) qs.set("status", params.status);
  if (params?.q) qs.set("q", params.q);
  if (params?.verified) qs.set("verified", params.verified);
  return adminRequest<AdminCreatorItem[]>(
    `/api/admin/creators${qs.toString() ? `?${qs.toString()}` : ""}`
  );
};

export const getAdminCreatorDetail = (id: string) =>
  adminRequest<AdminCreatorDetail>(`/api/admin/creators/${id}`);

export const updateAdminCreator = (
  id: string,
  payload: { status?: string; isVerified?: boolean }
) =>
  adminRequest<AdminCreatorItem>(`/api/admin/creators/${id}`, {
    method: "PATCH",
    body: JSON.stringify(payload),
  });

export const getAdminBusinesses = (params?: {
  status?: string;
  q?: string;
  verified?: string;
}) => {
  const qs = new URLSearchParams();
  if (params?.status) qs.set("status", params.status);
  if (params?.q) qs.set("q", params.q);
  if (params?.verified) qs.set("verified", params.verified);
  return adminRequest<AdminBusinessItem[]>(
    `/api/admin/businesses${qs.toString() ? `?${qs.toString()}` : ""}`
  );
};

export const getAdminBusinessDetail = (id: string) =>
  adminRequest<AdminBusinessDetail>(`/api/admin/businesses/${id}`);

export const updateAdminBusiness = (
  id: string,
  payload: { status?: string; isVerified?: boolean }
) =>
  adminRequest<AdminBusinessItem>(`/api/admin/businesses/${id}`, {
    method: "PATCH",
    body: JSON.stringify(payload),
  });

export const getAdminPayments = (params?: { status?: string; q?: string }) => {
  const qs = new URLSearchParams();
  if (params?.status) qs.set("status", params.status);
  if (params?.q) qs.set("q", params.q);
  return adminRequest<AdminPaymentItem[]>(
    `/api/admin/payments${qs.toString() ? `?${qs.toString()}` : ""}`
  );
};

export const releaseAdminPayment = (id: string, reason?: string) =>
  adminRequest<{ ok: boolean }>(`/api/admin/payments/${id}/release`, {
    method: "POST",
    body: JSON.stringify({ reason }),
  });

export const refundAdminPayment = (id: string, reason?: string) =>
  adminRequest<{ ok: boolean; refundId?: string | null }>(
    `/api/admin/payments/${id}/refund`,
    {
      method: "POST",
      body: JSON.stringify({ reason }),
    }
  );

export const retryAdminTransfer = (id: string) =>
  adminRequest<{ routeStatus: string }>(`/api/admin/payments/${id}/retry-transfer`, {
    method: "POST",
  });

export const getAdminChats = (params?: {
  q?: string;
  status?: string;
  hasProject?: string;
  hasDispute?: string;
}) => {
  const qs = new URLSearchParams();
  if (params?.q) qs.set("q", params.q);
  if (params?.status) qs.set("status", params.status);
  if (params?.hasProject) qs.set("hasProject", params.hasProject);
  if (params?.hasDispute) qs.set("hasDispute", params.hasDispute);
  return adminRequest<AdminChatSummary[]>(
    `/api/admin/chats${qs.toString() ? `?${qs.toString()}` : ""}`
  );
};

export const getAdminChatDetail = (conversationId: string) =>
  adminRequest<AdminChatDetail>(`/api/admin/chats/${conversationId}`);

export const getAdminDisputes = (status?: string) => {
  const qs = status ? `?status=${encodeURIComponent(status)}` : "";
  return adminRequest<AdminDisputeItem[]>(`/api/admin/disputes${qs}`);
};

export const resolveAdminDispute = (
  id: string,
  payload: {
    status: "RESOLVED_REFUND_BRAND" | "RESOLVED_RELEASE_CREATOR" | "RESOLVED_SPLIT";
    resolutionNote: string;
  }
) =>
  adminRequest<unknown>(`/api/admin/disputes/${id}/resolve`, {
    method: "POST",
    body: JSON.stringify(payload),
  });

export const getAdminAuditLogs = (limit = 100) =>
  adminRequest<AdminAuditLogItem[]>(`/api/admin/audit-logs?limit=${limit}`);
