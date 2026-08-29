import "server-only";
import { apiRequest } from "./client";
import { unwrapList } from "./normalize";
import type { CourseLessonProgress, StudentProgress } from "@/types";
export async function getProgress(courseId?: string) { const query=courseId?`?filters[course][id][$eq]=${encodeURIComponent(courseId)}`:""; return unwrapList<StudentProgress>(await apiRequest(`/api/progress${query}`,{authenticated:true})); }

export async function getMyCourseProgress(courseId: string): Promise<CourseLessonProgress | null> {
  const progress = unwrapList<CourseLessonProgress>(
    await apiRequest(`/api/me/courses/${encodeURIComponent(courseId)}/progress`, { authenticated: true }),
  );
  return progress[0] ?? null;
}
