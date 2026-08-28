import "server-only";
import { apiRequest } from "./client";
import { normalizeUser } from "./auth";
import { unwrapList } from "./normalize";
import type { PlatformStats, User } from "@/types";

export async function getPlatformStats() { return apiRequest<PlatformStats>("/api/admin/stats", { authenticated: true }); }
export async function getUsers(): Promise<User[]> {
  const users = unwrapList<Parameters<typeof normalizeUser>[0]>(await apiRequest("/api/users?populate=role", { authenticated: true }));
  return users.map(normalizeUser);
}
