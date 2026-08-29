import Link from "next/link";
import { ArrowRight, CheckCircle2, Circle, ClipboardCheck, Lock } from "lucide-react";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/page-header";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { getCourse } from "@/lib/api/courses";
import { getMyCourseProgress } from "@/lib/api/progress";
import { getStudentCourseQuiz } from "@/lib/api/quizzes";
import { requireRole } from "@/lib/auth/session";
import { UserRole } from "@/types";

export default async function EnrolledCoursePage({
  params,
  searchParams,
}: {
  params: Promise<{ courseId: string }>;
  searchParams: Promise<{ quizLocked?: string }>;
}) {
  await requireRole([UserRole.Student]);
  const [{ courseId }, query] = await Promise.all([params, searchParams]);
  const [course, courseProgress, quiz] = await Promise.all([
    getCourse(courseId),
    getMyCourseProgress(courseId).catch(() => null),
    getStudentCourseQuiz(courseId).catch(() => null),
  ]);
  if (!course) notFound();

  const completedIds = new Set((courseProgress?.completedLessonIds ?? []).map(String));
  const lessons = [...(course.lessons ?? [])]
    .sort((a, b) => a.position - b.position)
    .map(lesson => ({ ...lesson, completed: completedIds.has(String(lesson.id)) }));
  const completed = courseProgress?.completedLessons ?? lessons.filter(lesson => lesson.completed).length;
  const progress = courseProgress?.percentage ?? (lessons.length ? Math.round(completed / lessons.length * 100) : 0);
  const nextLesson = lessons.find(lesson => !lesson.completed);
  const lessonsComplete = lessons.length === 0 || completed >= lessons.length;
  const headerAction = nextLesson ? (
    <Button asChild>
      <Link href={`/dashboard/my-courses/${courseId}/lessons/${nextLesson.id}`}>
        Continue <ArrowRight className="size-4" />
      </Link>
    </Button>
  ) : quiz ? (
    <Button asChild>
      <Link href={`/dashboard/quiz/${courseId}`}>
        Take quiz <ClipboardCheck className="size-4" />
      </Link>
    </Button>
  ) : undefined;

  return (
    <div className="space-y-8">
      {query.quizLocked === "1" && (
        <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
          <Lock className="mt-0.5 size-4 shrink-0" />
          <p>Complete every lesson before starting the course quiz.</p>
        </div>
      )}
      <PageHeader title={course.title} description={course.description} actions={headerAction} />
      <div className="rounded-2xl border bg-card p-6">
        <div className="mb-3 flex items-center justify-between text-sm">
          <span>{completed} of {lessons.length} lessons completed</span>
          <strong>{progress}%</strong>
        </div>
        <Progress value={progress} />
      </div>
      <section>
        <h2 className="mb-4 text-lg font-semibold">Lessons</h2>
        <div className="divide-y overflow-hidden rounded-2xl border bg-card">
          {lessons.map((lesson, index) => {
            const locked = lessons.slice(0, index).some(item => !item.completed);
            return (
              <Link key={lesson.id} href={`/dashboard/my-courses/${courseId}/lessons/${lesson.id}`} className="flex items-center gap-4 p-5 hover:bg-muted/40" aria-label={locked ? `${lesson.title}, locked` : undefined}>
                {lesson.completed ? <CheckCircle2 className="size-5 shrink-0 text-primary" /> : locked ? <Lock className="size-5 shrink-0 text-muted-foreground" /> : <Circle className="size-5 shrink-0 text-muted-foreground" />}
                <div className="min-w-0 flex-1">
                  <p className="font-medium">{index + 1}. {lesson.title}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{locked ? "Complete the previous lesson to unlock" : lesson.videoUrl ? "Video" : "Reading"}</p>
                </div>
                {locked ? <Lock className="size-4 text-muted-foreground" /> : <ArrowRight className="size-4 text-muted-foreground" />}
              </Link>
            );
          })}
        </div>
      </section>
      {quiz && (
        <section>
          <h2 className="mb-4 text-lg font-semibold">Course quiz</h2>
          {lessonsComplete ? (
            <Link href={`/dashboard/quiz/${courseId}`} className="group flex items-center gap-4 rounded-2xl border bg-card p-6 transition-colors hover:bg-muted/40">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary"><ClipboardCheck className="size-6" /></span>
              <div className="min-w-0 flex-1">
                <p className="font-semibold">{quiz.title}</p>
                <p className="mt-1 text-sm text-muted-foreground">{quiz.questions.length} questions · Ready to begin</p>
              </div>
              <span className="flex items-center gap-2 text-sm font-medium text-primary">Take quiz <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" /></span>
            </Link>
          ) : (
            <div className="flex items-center gap-4 rounded-2xl border bg-muted/30 p-6 text-muted-foreground">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-muted"><Lock className="size-5" /></span>
              <div>
                <p className="font-medium text-foreground">{quiz.title}</p>
                <p className="mt-1 text-sm">Complete all {lessons.length} lessons to unlock this quiz.</p>
              </div>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
