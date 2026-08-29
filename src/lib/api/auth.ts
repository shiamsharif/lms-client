import "server-only";
import { apiRequest } from "./client";
import { normalizeRole } from "@/lib/permissions";
import type { User, UserRole } from "@/types";

interface StrapiRole {
  name?: string;
  type?: string;
}
interface StrapiUser extends Omit<User, "role"> {
  role?: StrapiRole | string;
}
interface AuthResponse {
  jwt: string;
  user: StrapiUser;
}

export function normalizeUser(user: StrapiUser): User {
  const role =
    typeof user.role === "string"
      ? user.role
      : (user.role?.name ?? user.role?.type);
  return { ...user, role: normalizeRole(role) };
}

export async function login(identifier: string, password: string) {
  const response = await apiRequest<AuthResponse>("/api/auth/local", {
    method: "POST",
    body: JSON.stringify({ identifier, password }),
  });
  return { token: response.jwt, user: normalizeUser(response.user) };
}

export async function signup(
  username: string,
  email: string,
  password: string,
  role: UserRole,
  inviteCode?: string,
) {
  const response = await apiRequest<AuthResponse>("/api/app/auth/register", {
    method: "POST",
    body: JSON.stringify({
      username,
      email,
      password,
      role: role.toLowerCase().replaceAll("_", "-"),
      ...(inviteCode ? { inviteCode } : {}),
    }),
  });
  return { token: response.jwt, user: normalizeUser(response.user) };
}

export async function getCurrentUser(): Promise<User | null> {
  try {
    const user = await apiRequest<StrapiUser>("/api/users/me?populate=role", {
      authenticated: true,
    });
    return normalizeUser(user);
  } catch (error) {
    if (error instanceof Error && "status" in error && error.status === 401)
      return null;
    return null;
  }
}
