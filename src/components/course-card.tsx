import Link from "next/link";
import { ArrowRight, UserRound } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import type { Course } from "@/types";

export function CourseCard({
  course,
  enrolled = false,
}: {
  course: Course;
  enrolled?: boolean;
}) {
  const completed = course.completedLessons ?? 0;
  const total = course.lessonCount ?? course.lessons?.length ?? 0;
  const progress =
    course.progress ?? (total ? Math.round((completed / total) * 100) : 0);
  return (
    <Card className="group overflow-hidden">
      <div
        className="aspect-[16/9] bg-gradient-to-br from-[#c8ddd6] via-[#e8efe9] to-[#dfd4bd] bg-cover bg-center"
        style={
          course.coverImageUrl
            ? {
                backgroundImage: `linear-gradient(120deg, rgba(18,61,51,.08), rgba(255,255,255,.12)), url(${JSON.stringify(course.coverImageUrl).slice(1, -1)})`,
              }
            : undefined
        }
      >
        <div className="flex h-full items-end p-5">
          <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-primary shadow-sm">
            {total || "New"} {total === 1 ? "lesson" : "lessons"}
          </span>
        </div>
      </div>
      <CardContent className="p-5">
        <h2 className="line-clamp-1 text-lg font-semibold">{course.title}</h2>
        <p className="mt-2 line-clamp-2 min-h-10 text-sm leading-5 text-muted-foreground">
          {course.description}
        </p>
        {course.instructor && (
          <p className="mt-4 flex items-center gap-1.5 text-xs text-muted-foreground">
            <UserRound className="size-3.5" />
            {course.instructor.username}
          </p>
        )}
        {enrolled && (
          <div className="mt-5">
            <div className="mb-2 flex justify-between text-xs">
              <span>
                {completed} of {total} lessons
              </span>
              <span className="font-medium">{progress}%</span>
            </div>
            <Progress value={progress} />
          </div>
        )}
        <Button
          asChild
          className="mt-5 w-full"
          variant={enrolled ? "default" : "outline"}
        >
          <Link
            href={
              enrolled
                ? `/dashboard/my-courses/${course.id}`
                : `/courses/${course.slug}`
            }
          >
            {enrolled ? "Continue learning" : "View course"}
            <ArrowRight className="size-4" />
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
}
