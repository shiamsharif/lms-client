import "server-only";
import { apiRequest } from "./client";
import { unwrapList, unwrapOne } from "./normalize";
import { getCourses } from "./courses";
import type { Course, CourseLessonProgress, StudentProgress } from "@/types";

interface ApiStudentProgress {
  student: { id: number | string; username: string; email?: string };
  completedLessons: number;
  totalLessons: number;
  percentage: number;
}

async function getCourseStudentProgress(
  course: Pick<Course, "id" | "title">,
): Promise<StudentProgress[]> {
  const rows = unwrapList<ApiStudentProgress>(
    await apiRequest(
      `/api/courses/${encodeURIComponent(String(course.id))}/students/progress`,
      { authenticated: true },
    ),
  );
  return rows.map((row) => ({
    id: `${course.id}-${row.student.id}`,
    student: { ...row.student, email: row.student.email ?? "" },
    course: { id: course.id, title: course.title },
    completedLessons: row.completedLessons,
    totalLessons: row.totalLessons,
    progress: row.percentage,
  }));
}

export async function getProgress(
  courseId?: string,
): Promise<StudentProgress[]> {
  if (courseId) {
    const course = unwrapOne<Course>(
      await apiRequest(`/api/courses/${encodeURIComponent(courseId)}`),
    );
    return getCourseStudentProgress(course);
  }
  const courses = await getCourses();
  const records = await Promise.all(
    courses.map((course) => getCourseStudentProgress(course).catch(() => [])),
  );
  return records.flat();
}

export async function getMyCourseProgress(
  courseId: string,
): Promise<CourseLessonProgress | null> {
  const progress = unwrapList<CourseLessonProgress>(
    await apiRequest(
      `/api/me/courses/${encodeURIComponent(courseId)}/progress`,
      { authenticated: true },
    ),
  );
  return progress[0] ?? null;
}
