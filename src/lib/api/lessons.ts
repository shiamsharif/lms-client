import "server-only";
import { apiRequest } from "./client";
import { unwrapList } from "./normalize";
import type { Lesson } from "@/types";

export async function getLessons(courseId: string): Promise<Lesson[]> {
  return unwrapList<Lesson>(
    await apiRequest(`/api/courses/${encodeURIComponent(courseId)}/lessons`, {
      authenticated: true,
    }),
  );
}
export async function getLesson(courseId: string, lessonId: string) {
  const lessons = await getLessons(courseId);
  return (
    lessons.find(
      (lesson) =>
        String(lesson.id) === lessonId || lesson.documentId === lessonId,
    ) ?? null
  );
}
