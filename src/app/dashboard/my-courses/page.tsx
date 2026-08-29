import Link from "next/link";
import { CourseCard } from "@/components/course-card";
import { EmptyState } from "@/components/empty-state";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { getCourse, getMyCourses } from "@/lib/api/courses";
import { getMyCourseProgress } from "@/lib/api/progress";
import { requireRole } from "@/lib/auth/session";
import { UserRole } from "@/types";
export default async function MyCoursesPage() { await requireRole([UserRole.Student]); const enrollments = await getMyCourses().catch(() => []); const courses = await Promise.all(enrollments.map(async enrollment => { const courseId = String(enrollment.course.id); const [course, progress] = await Promise.all([getCourse(courseId).catch(()=>null), getMyCourseProgress(courseId).catch(()=>null)]); const fullCourse = course ?? enrollment.course; const totalLessons = progress?.totalLessons ?? fullCourse.lessonCount ?? fullCourse.lessons?.length ?? enrollment.totalLessons ?? 0; const completedLessons = progress?.completedLessons ?? enrollment.completedLessons ?? 0; const percentage = progress?.percentage ?? enrollment.progress ?? (totalLessons ? Math.round(completedLessons/totalLessons*100) : 0); return { ...enrollment.course, ...fullCourse, completedLessons, lessonCount: totalLessons, progress: percentage }; })); return <div><PageHeader title="My courses" description="Your enrolled courses and saved progress." actions={<Button asChild variant="outline"><Link href="/courses">Browse courses</Link></Button>} /><div className="mt-8">{courses.length ? <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">{courses.map(course => <CourseCard key={course.id} course={course} enrolled />)}</div> : <EmptyState title="Your learning list is empty" description="Enroll in a course to see it here and start tracking progress." action={<Button asChild><Link href="/courses">Explore courses</Link></Button>} />}</div></div>; }
