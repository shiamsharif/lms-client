import "server-only";
import { apiRequest } from "./client";
import { unwrapList, unwrapOne } from "./normalize";
import type { Lesson } from "@/types";

export async function getLessons(courseId: string): Promise<Lesson[]> {
  return unwrapList<Lesson>(await apiRequest(`/api/courses/${encodeURIComponent(courseId)}/lessons`, { authenticated: true }));
}
export async function getLesson(courseId: string, lessonId: string) {
  return unwrapOne<Lesson>(await apiRequest(`/api/courses/${encodeURIComponent(courseId)}/lessons/${encodeURIComponent(lessonId)}`, { authenticated: true }));
}
