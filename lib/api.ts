const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:3005"
).replace(/\/$/, "");

export type UserRole = "business" | "creator";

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

async function postJson<TResponse extends ApiResponse>(
  path: string,
  body: unknown
): Promise<TResponse> {
  const res = await fetch(`${API_BASE_URL}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(body),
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
  return postJson<ApiResponse>("/api/otp/send", payload);
}

export async function registerBusiness(payload: Record<string, unknown>) {
  return postJson<ApiResponse & { user?: AuthUser }>("/api/business/register", payload);
}

export async function registerCreator(payload: Record<string, unknown>) {
  return postJson<ApiResponse & { user?: AuthUser }>("/api/creator/register", payload);
}

export async function requestLoginOtp(payload: { email: string }) {
  return postJson<ApiResponse & { availableRoles: UserRole[] }>(
    "/api/auth/send-otp",
    payload
  );
}

export async function verifyLoginOtp(payload: {
  email: string;
  otpCode: string;
  role?: UserRole;
}) {
  return postJson<ApiResponse & { user: AuthUser }>(
    "/api/auth/verify-otp",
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
  return postJson<ApiResponse>("/api/auth/logout", {});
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
