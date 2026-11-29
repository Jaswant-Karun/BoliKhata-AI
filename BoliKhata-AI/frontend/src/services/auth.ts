import { AuthTokenResponse, BusinessCategory, LanguageCode, MerchantUser } from "@/types";

const API_BASE_URL =
  (
    process.env.NEXT_PUBLIC_API_BASE_URL ||
    process.env.NEXT_PUBLIC_API_URL ||
    "http://127.0.0.1:8000"
  ).replace(/\/$/, "");

const ACCESS_TOKEN_KEY = "bolikhata_access_token";
const REFRESH_TOKEN_KEY = "bolikhata_refresh_token";

export function getStoredTokens() {
  if (typeof window === "undefined") return { access: null, refresh: null };
  return {
    access: window.localStorage.getItem(ACCESS_TOKEN_KEY),
    refresh: window.localStorage.getItem(REFRESH_TOKEN_KEY),
  };
}

export function storeTokens(access: string, refresh: string) {
  window.localStorage.setItem(ACCESS_TOKEN_KEY, access);
  window.localStorage.setItem(REFRESH_TOKEN_KEY, refresh);
}

export function clearTokens() {
  window.localStorage.removeItem(ACCESS_TOKEN_KEY);
  window.localStorage.removeItem(REFRESH_TOKEN_KEY);
}

async function parseError(res: Response, fallback: string): Promise<string> {
  try {
    const data = await res.json();
    if (typeof data.detail === "string") return data.detail;
    if (Array.isArray(data.detail) && data.detail[0]?.msg) {
      return data.detail[0].msg;
    }
  } catch {
    // ignore JSON parse failure
  }
  return fallback;
}

async function safeFetch(url: string, init?: RequestInit): Promise<Response> {
  try {
    return await fetch(url, init);
  } catch {
    throw new Error(
      `Unable to reach the BoliKhata AI backend (${API_BASE_URL}). If on Vercel, verify NEXT_PUBLIC_API_BASE_URL is set and redeployed, and Render is awake.`
    );
  }
}

export async function authFetch(
  path: string,
  options: RequestInit = {}
): Promise<Response> {
  const { access, refresh } = getStoredTokens();
  const headers = new Headers(options.headers);
  if (!headers.has("Content-Type") && options.body) {
    headers.set("Content-Type", "application/json");
  }
  if (access) {
    headers.set("Authorization", `Bearer ${access}`);
  }

  let res = await safeFetch(`${API_BASE_URL}${path}`, { ...options, headers });

  if (res.status === 401 && refresh) {
    const refreshRes = await safeFetch(`${API_BASE_URL}/api/auth/refresh`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ refresh_token: refresh }),
    });
    if (refreshRes.ok) {
      const tokens: AuthTokenResponse = await refreshRes.json();
      storeTokens(tokens.access_token, tokens.refresh_token);
      headers.set("Authorization", `Bearer ${tokens.access_token}`);
      res = await fetch(`${API_BASE_URL}${path}`, { ...options, headers });
    } else {
      clearTokens();
    }
  }

  return res;
}

export async function registerMerchant(payload: {
  name: string;
  email: string;
  password: string;
  business_name?: string;
  preferred_language?: LanguageCode;
}): Promise<AuthTokenResponse> {
  const res = await safeFetch(`${API_BASE_URL}/api/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    throw new Error(await parseError(res, "Registration failed."));
  }
  const data: AuthTokenResponse = await res.json();
  storeTokens(data.access_token, data.refresh_token);
  return data;
}

export async function loginDemoMerchant(): Promise<AuthTokenResponse> {
  const res = await safeFetch(`${API_BASE_URL}/api/auth/demo`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
  });
  if (!res.ok) {
    throw new Error(await parseError(res, "Unable to start demo session."));
  }
  const data: AuthTokenResponse = await res.json();
  storeTokens(data.access_token, data.refresh_token);
  return data;
}

export async function resetDemoData(): Promise<{ message: string }> {
  const res = await authFetch("/api/auth/demo/reset", {
    method: "POST",
  });
  if (!res.ok) {
    throw new Error(await parseError(res, "Unable to reset demo data."));
  }
  return res.json();
}

export async function loginMerchant(payload: {
  email: string;
  password: string;
}): Promise<AuthTokenResponse> {
  const res = await safeFetch(`${API_BASE_URL}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    throw new Error(await parseError(res, "Invalid email or password."));
  }
  const data: AuthTokenResponse = await res.json();
  storeTokens(data.access_token, data.refresh_token);
  return data;
}

export async function logoutMerchant(): Promise<void> {
  const { refresh } = getStoredTokens();
  try {
    await authFetch("/api/auth/logout", {
      method: "POST",
      body: JSON.stringify({ refresh_token: refresh }),
    });
  } finally {
    clearTokens();
  }
}

export async function fetchCurrentMerchant(): Promise<MerchantUser> {
  const res = await authFetch("/api/auth/me");
  if (!res.ok) {
    throw new Error(await parseError(res, "Not authenticated."));
  }
  return res.json();
}

export async function submitOnboarding(payload: {
  business_name: string;
  business_category: BusinessCategory;
  preferred_language: LanguageCode;
  location?: string;
}): Promise<MerchantUser> {
  const res = await authFetch("/api/auth/onboarding", {
    method: "POST",
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    throw new Error(await parseError(res, "Onboarding failed."));
  }
  return res.json();
}

export async function updateMerchantProfile(payload: {
  name?: string;
  business_name?: string;
  business_category?: BusinessCategory;
  preferred_language?: LanguageCode;
  location?: string;
}): Promise<MerchantUser> {
  const res = await authFetch("/api/auth/profile", {
    method: "PATCH",
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    throw new Error(await parseError(res, "Profile update failed."));
  }
  return res.json();
}
