import "server-only";
import { apiRequest } from "./client";
import { unwrapList, unwrapOne } from "./normalize";
import type { Course, Enrollment } from "@/types";

const courseQuery = "populate[instructor]=*&populate[lessons][sort]=position:asc";

export async function getCourses({ own = false } = {}): Promise<Course[]> {
  const filter = own ? "&filters[instructor][id][$eq]=me" : "";
  return unwrapList<Course>(await apiRequest(`/api/courses?${courseQuery}${filter}`, { authenticated: own }));
}
export async function getCourseBySlug(slug: string) {
  const courses = unwrapList<Course>(await apiRequest(`/api/courses?filters[slug][$eq]=${encodeURIComponent(slug)}&${courseQuery}`));
  return courses[0] ?? null;
}
export async function getCourse(id: string, authenticated = true) {
  try { return unwrapOne<Course>(await apiRequest(`/api/courses/${encodeURIComponent(id)}?${courseQuery}`, { authenticated })); }
  catch { return null; }
}
export async function getMyCourses(): Promise<Enrollment[]> {
  return unwrapList<Enrollment>(await apiRequest("/api/enrollments/me?populate[course][populate]=*", { authenticated: true }));
}
