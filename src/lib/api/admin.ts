import "server-only";
import { apiRequest } from "./client";
import { normalizeUser } from "./auth";
import { unwrapList, unwrapOne } from "./normalize";
import type { PlatformStats, User } from "@/types";

interface ApiPlatformStats {
  users: number;
  students: number;
  courses: number;
  enrollments: number;
}
export async function getPlatformStats(): Promise<PlatformStats> {
  const stats = unwrapOne<ApiPlatformStats>(
    await apiRequest("/api/admin/stats", { authenticated: true }),
  );
  const users = await getUsers();
  return {
    totalUsers: stats.users,
    students: stats.students,
    instructors: users.filter((user) => user.role === "INSTRUCTOR").length,
    contentManagers: users.filter((user) => user.role === "CONTENT_MANAGER")
      .length,
    totalCourses: stats.courses,
    totalEnrollments: stats.enrollments,
  };
}
export async function getUsers(): Promise<User[]> {
  const users = unwrapList<Parameters<typeof normalizeUser>[0]>(
    await apiRequest("/api/admin/users", { authenticated: true }),
  );
  return users.map(normalizeUser);
}
