import "server-only";
import { apiRequest } from "./client";
import { unwrapList } from "./normalize";
import type { BlogPost } from "@/types";

export async function getPublishedPosts() {
  return unwrapList<BlogPost>(await apiRequest("/api/blogs?status=published&sort=publishedAt:desc&populate=*"));
}
export async function getPostBySlug(slug: string) {
  const posts = unwrapList<BlogPost>(await apiRequest(`/api/blogs?status=published&filters[slug][$eq]=${encodeURIComponent(slug)}&populate=*`));
  return posts[0] ?? null;
}
export async function getAllPosts() {
  return unwrapList<BlogPost>(await apiRequest("/api/blogs?status=draft&sort=updatedAt:desc&populate=*", { authenticated: true }));
}
