import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/api/auth";
import type { UserRole } from "@/types";

export const currentUser = cache(getCurrentUser);

export async function requireUser() {
  const user = await currentUser();
  if (!user) redirect("/login?next=/dashboard");
  return user;
}

export async function requireRole(roles: UserRole[]) {
  const user = await requireUser();
  if (!roles.includes(user.role)) redirect("/dashboard?forbidden=1");
  return user;
}
