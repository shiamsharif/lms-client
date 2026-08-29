import { NextRequest } from "next/server";
import { getAuthToken } from "@/lib/auth/cookie";
import { getApiUrl } from "@/lib/api/client";

const METHODS_WITH_BODY = new Set(["POST", "PUT", "PATCH", "DELETE"]);

async function proxy(
  request: NextRequest,
  { params }: { params: Promise<{ path: string[] }> },
) {
  const token = await getAuthToken();
  if (!token)
    return Response.json({ error: "Authentication required" }, { status: 401 });
  const { path } = await params;
  const target = new URL(
    getApiUrl(`/api/${path.map(encodeURIComponent).join("/")}`),
  );
  request.nextUrl.searchParams.forEach((value, key) =>
    target.searchParams.append(key, value),
  );
  const headers = new Headers();
  headers.set("Authorization", `Bearer ${token}`);
  headers.set("Accept", "application/json");
  const contentType = request.headers.get("content-type");
  if (contentType) headers.set("Content-Type", contentType);
  try {
    const response = await fetch(target, {
      method: request.method,
      headers,
      body: METHODS_WITH_BODY.has(request.method)
        ? await request.arrayBuffer()
        : undefined,
      cache: "no-store",
    });
    return new Response(response.body, {
      status: response.status,
      headers: {
        "Content-Type":
          response.headers.get("content-type") ?? "application/json",
      },
    });
  } catch {
    return Response.json(
      { error: "Upstream service unavailable" },
      { status: 502 },
    );
  }
}

export const GET = proxy;
export const POST = proxy;
export const PUT = proxy;
export const PATCH = proxy;
export const DELETE = proxy;
