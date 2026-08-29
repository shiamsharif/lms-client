import { notFound, redirect } from "next/navigation";
import { LessonPlayer } from "@/components/lesson-player";
import { getCourse } from "@/lib/api/courses";
import { getLesson } from "@/lib/api/lessons";
import { getMyCourseProgress } from "@/lib/api/progress";
import { requireRole } from "@/lib/auth/session";
import { UserRole } from "@/types";
export default async function LessonPage({
  params,
  searchParams,
}: {
  params: Promise<{ courseId: string; lessonId: string }>;
  searchParams: Promise<{ sequenceWarning?: string }>;
}) {
  await requireRole([UserRole.Student]);
  const [{ courseId, lessonId }, query] = await Promise.all([
    params,
    searchParams,
  ]);
  const [course, lesson, progress] = await Promise.all([
    getCourse(courseId),
    getLesson(courseId, lessonId).catch(() => null),
    getMyCourseProgress(courseId).catch(() => null),
  ]);
  if (!course || !lesson) notFound();
  const completedIds = new Set(
    (progress?.completedLessonIds ?? []).map(String),
  );
  const lessons = [...(course.lessons ?? [])]
    .sort((a, b) => a.position - b.position)
    .map((item) => ({ ...item, completed: completedIds.has(String(item.id)) }));
  const currentIndex = lessons.findIndex(
    (item) => String(item.id) === String(lesson.id),
  );
  const requiredLesson = lessons
    .slice(0, currentIndex)
    .find((item) => !item.completed);
  if (requiredLesson)
    redirect(
      `/dashboard/my-courses/${courseId}/lessons/${requiredLesson.id}?sequenceWarning=1`,
    );
  const currentLesson = lessons[currentIndex] ?? lesson;
  const initialMessage =
    query.sequenceWarning === "1"
      ? "Complete this lesson first to unlock the next lesson."
      : "";
  return (
    <LessonPlayer
      course={course}
      lesson={currentLesson}
      lessons={lessons}
      initialMessage={initialMessage}
    />
  );
}
