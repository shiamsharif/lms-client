import "server-only";
import { apiRequest } from "./client";
import { unwrapList, unwrapOne } from "./normalize";
import type { Course, Enrollment, Lesson } from "@/types";

const courseQuery =
  "populate[instructor]=*&populate[lessons][sort]=position:asc";

export async function getCourses({ own = false } = {}): Promise<Course[]> {
  const path = own ? "/api/management/courses" : `/api/courses?${courseQuery}`;
  return unwrapList<Course>(await apiRequest(path, { authenticated: own }));
}
export async function getCourseBySlug(slug: string): Promise<Course | null> {
  const courses = await getCourses();
  return courses.find((course) => course.slug === slug) ?? null;
}
export async function getCourse(id: string, authenticated = true) {
  try {
    const course = unwrapOne<Course>(
      await apiRequest(`/api/courses/${encodeURIComponent(id)}`, {
        authenticated,
      }),
    );
    if (!authenticated) return course;
    const lessons = unwrapList<Lesson>(
      await apiRequest(`/api/courses/${encodeURIComponent(id)}/lessons`, {
        authenticated: true,
      }),
    );
    return { ...course, lessons };
  } catch {
    return null;
  }
}
export async function getMyCourses(): Promise<Enrollment[]> {
  return unwrapList<Enrollment>(
    await apiRequest("/api/me/courses", { authenticated: true }),
  );
}
