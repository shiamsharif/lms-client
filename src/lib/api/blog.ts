import "server-only";
import { apiRequest } from "./client";
import { unwrapList } from "./normalize";
import type { BlogPost } from "@/types";

export async function getPublishedPosts() {
  return unwrapList<BlogPost>(
    await apiRequest(
      "/api/blogs?status=published&sort=publishedAt:desc&populate=*",
    ),
  );
}
export async function getPostBySlug(slug: string) {
  try {
    return (
      await apiRequest<{ data: BlogPost }>(
        `/api/blogs/${encodeURIComponent(slug)}`,
      )
    ).data;
  } catch {
    return null;
  }
}
export async function getAllPosts() {
  return unwrapList<BlogPost>(
    await apiRequest("/api/management/blogs", { authenticated: true }),
  );
}
