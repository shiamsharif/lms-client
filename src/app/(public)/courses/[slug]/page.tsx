import { notFound } from "next/navigation";
import {
  BarChart3,
  BookOpen,
  CheckCircle2,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import { EnrollButton } from "@/components/enroll-button";
import { Badge } from "@/components/ui/badge";
import { getCourseBySlug } from "@/lib/api/courses";
export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = await getCourseBySlug(slug).catch(() => null);
  if (!course) notFound();
  const lessons = [...(course.lessons ?? [])].sort(
    (a, b) => a.position - b.position,
  );
  return (
    <div>
      <section className="border-b bg-card">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1fr_380px] lg:px-8">
          <div>
            <Badge>Course</Badge>
            <h1 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">
              {course.title}
            </h1>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-muted-foreground">
              {course.description}
            </p>
            <div className="mt-7 flex flex-wrap gap-5 text-sm text-muted-foreground">
              {course.instructor && (
                <span className="flex items-center gap-2">
                  <UserRound className="size-4" />
                  {course.instructor.username}
                </span>
              )}
              <span className="flex items-center gap-2">
                <BookOpen className="size-4" />
                {lessons.length} lessons
              </span>
            </div>
          </div>
          <aside className="self-start overflow-hidden rounded-2xl border bg-background shadow-lg shadow-primary/5 lg:sticky lg:top-24">
            <div className="bg-primary p-6 text-primary-foreground">
              <span className="mb-4 flex size-11 items-center justify-center rounded-xl bg-white/10">
                <BookOpen className="size-5" />
              </span>
              <h2 className="text-xl font-semibold">Start learning today</h2>
              <p className="mt-2 text-sm leading-6 text-white/80">
                Enroll once and move through the course at your own pace.
              </p>
            </div>
            <div className="p-6">
              <div className="mb-6 grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-muted/50 p-3">
                  <BookOpen className="mb-2 size-4 text-primary" />
                  <p className="text-lg font-semibold">{lessons.length}</p>
                  <p className="text-xs text-muted-foreground">Total lessons</p>
                </div>
                <div className="rounded-xl bg-muted/50 p-3">
                  <BarChart3 className="mb-2 size-4 text-primary" />
                  <p className="text-lg font-semibold">Progress</p>
                  <p className="text-xs text-muted-foreground">
                    Saved as you learn
                  </p>
                </div>
              </div>
              <ul className="mb-6 space-y-3 text-sm">
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="size-4 shrink-0 text-primary" />
                  Access every course lesson
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="size-4 shrink-0 text-primary" />
                  Track completed lessons
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="size-4 shrink-0 text-primary" />
                  Unlock quizzes and assessments
                </li>
              </ul>
              <EnrollButton
                courseId={course.id}
                courseSlug={course.slug}
                enrolled={course.enrolled}
              />
              <p className="mt-4 flex items-center justify-center gap-2 text-xs text-muted-foreground">
                <ShieldCheck className="size-3.5" />
                Your progress is saved automatically
              </p>
            </div>
          </aside>
        </div>
      </section>
      <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <h2 className="text-2xl font-semibold">Course outline</h2>
        <div className="mt-6 divide-y rounded-2xl border bg-card">
          {lessons.length ? (
            lessons.map((lesson, index) => (
              <div key={lesson.id} className="flex items-center gap-4 p-5">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-muted text-sm font-medium">
                  {index + 1}
                </span>
                <div>
                  <p className="font-medium">{lesson.title}</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {lesson.videoUrl || lesson.hasVideo
                      ? "Video lesson"
                      : "Reading lesson"}
                  </p>
                </div>
              </div>
            ))
          ) : (
            <div className="p-8 text-center text-sm text-muted-foreground">
              The course outline is being prepared.
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
