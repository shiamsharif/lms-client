import { UserRole, type User } from "@/types";

const hasRole = (user: User | null | undefined, roles: UserRole[]) =>
  !!user && roles.includes(user.role);

export const isAdmin = (user?: User | null) => hasRole(user, [UserRole.Admin]);
export const canManageUsers = (user?: User | null) =>
  hasRole(user, [UserRole.Admin, UserRole.ContentManager]);
export const canManageCourses = (user?: User | null) =>
  hasRole(user, [UserRole.Admin, UserRole.ContentManager, UserRole.Instructor]);
export const canManageAllCourses = (user?: User | null) =>
  hasRole(user, [UserRole.Admin, UserRole.ContentManager]);
export const canManageBlogs = (user?: User | null) =>
  hasRole(user, [UserRole.Admin, UserRole.ContentManager]);
export const canViewProgress = (user?: User | null) =>
  hasRole(user, [UserRole.Admin, UserRole.ContentManager, UserRole.Instructor]);
export const isStudent = (user?: User | null) =>
  hasRole(user, [UserRole.Student]);

export function roleLabel(role: UserRole) {
  return {
    [UserRole.Admin]: "Admin",
    [UserRole.ContentManager]: "Content manager",
    [UserRole.Instructor]: "Instructor",
    [UserRole.Student]: "Student",
  }[role];
}

export function normalizeRole(value?: string | null): UserRole {
  const normalized = value?.trim().toUpperCase().replace(/[ -]+/g, "_");
  if (normalized === "MANAGER") return UserRole.ContentManager;
  return Object.values(UserRole).includes(normalized as UserRole)
    ? (normalized as UserRole)
    : UserRole.Student;
}
