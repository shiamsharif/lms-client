import { ApiError, userMessageForStatus } from "./errors";

export async function browserApi<T>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  const headers = new Headers(options.headers);
  if (options.body && !(options.body instanceof FormData))
    headers.set("Content-Type", "application/json");
  const response = await fetch(
    `/api/backend${path.startsWith("/") ? path : `/${path}`}`,
    { ...options, headers },
  );
  if (!response.ok)
    throw new ApiError(response.status, userMessageForStatus(response.status));
  if (response.status === 204) return undefined as T;
  return response.json() as Promise<T>;
}
