import "server-only";
import { getAuthToken } from "@/lib/auth/cookie";
import { ApiError, userMessageForStatus } from "./errors";

export interface ApiRequestOptions extends RequestInit { authenticated?: boolean; }

export function getApiUrl(path: string) {
  const base = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "");
  if (!base) throw new ApiError(500, "The API URL is not configured.");
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

export async function apiRequest<T>(path: string, options: ApiRequestOptions = {}): Promise<T> {
  const headers = new Headers(options.headers);
  headers.set("Accept", "application/json");
  if (options.body && !(options.body instanceof FormData)) headers.set("Content-Type", "application/json");
  if (options.authenticated) {
    const token = await getAuthToken();
    if (!token) throw new ApiError(401);
    headers.set("Authorization", `Bearer ${token}`);
  }
  let response: Response;
  try {
    response = await fetch(getApiUrl(path), { ...options, headers, cache: options.cache ?? "no-store" });
  } catch {
    throw new ApiError(500, "The learning service is currently unavailable. Please try again.");
  }
  if (!response.ok) throw new ApiError(response.status, userMessageForStatus(response.status));
  if (response.status === 204) return undefined as T;
  return response.json() as Promise<T>;
}
