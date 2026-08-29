import { notFound } from "next/navigation";
import { LessonPlayer } from "@/components/lesson-player";
import { getCourse } from "@/lib/api/courses";
import { getLesson } from "@/lib/api/lessons";
import { getMyCourseProgress } from "@/lib/api/progress";
import { requireRole } from "@/lib/auth/session";
import { UserRole } from "@/types";
export default async function LessonPage({ params }: { params: Promise<{ courseId: string; lessonId: string }> }) { await requireRole([UserRole.Student]); const { courseId, lessonId } = await params; const [course, lesson, progress] = await Promise.all([getCourse(courseId), getLesson(courseId, lessonId).catch(()=>null), getMyCourseProgress(courseId).catch(()=>null)]); if (!course || !lesson) notFound(); const completedIds = new Set((progress?.completedLessonIds ?? []).map(String)); const lessons = [...(course.lessons ?? [])].sort((a,b)=>a.position-b.position).map(item=>({ ...item, completed: completedIds.has(String(item.id)) })); const currentLesson = lessons.find(item=>String(item.id)===String(lesson.id)) ?? lesson; return <LessonPlayer course={course} lesson={currentLesson} lessons={lessons} />; }
