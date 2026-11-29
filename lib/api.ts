const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:3005"
).replace(/\/$/, "");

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

async function postJson<TResponse>(
  path: string,
  body: unknown
): Promise<{ ok: boolean; data: TResponse }> {
  const res = await fetch(`${API_BASE_URL}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = (await res.json()) as TResponse;
  return { ok: res.ok, data };
}

export async function sendOtp(payload: {
  email: string;
  turnstileToken: string | null;
}) {
  return postJson<ApiResponse>("/api/otp/send", payload);
}

export async function registerBusiness(payload: Record<string, unknown>) {
  return postJson<ApiResponse>("/api/business/register", payload);
}

export async function registerCreator(payload: Record<string, unknown>) {
  return postJson<ApiResponse>("/api/creator/register", payload);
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
