import { notFound } from "next/navigation";
import { LessonPlayer } from "@/components/lesson-player";
import { getCourse } from "@/lib/api/courses";
import { getLesson } from "@/lib/api/lessons";
import { requireRole } from "@/lib/auth/session";
import { UserRole } from "@/types";
export default async function LessonPage({ params }: { params: Promise<{ courseId: string; lessonId: string }> }) { await requireRole([UserRole.Student]); const { courseId, lessonId } = await params; const [course, lesson] = await Promise.all([getCourse(courseId), getLesson(courseId, lessonId).catch(()=>null)]); if (!course || !lesson) notFound(); const lessons = [...(course.lessons ?? [])].sort((a,b)=>a.position-b.position); return <LessonPlayer course={course} lesson={lesson} lessons={lessons} />; }
