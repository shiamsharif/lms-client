"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { BookOpen, MoreHorizontal, Plus, Trash2 } from "lucide-react";
import { ConfirmDialog } from "@/components/confirm-dialog";
import { EmptyState } from "@/components/empty-state";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { browserApi } from "@/lib/api/browser";
import { getApiErrorMessage } from "@/lib/api/errors";
import type { Course } from "@/types";
export function CourseManager({
  courses,
  basePath,
  canCreate = true,
}: {
  courses: Course[];
  basePath: string;
  canCreate?: boolean;
}) {
  const router = useRouter();
  const [pendingId, setPendingId] = useState<string>();
  const [message, setMessage] = useState("");
  async function remove(course: Course) {
    setPendingId(String(course.id));
    setMessage("");
    try {
      await browserApi(`/courses/${course.id}`, { method: "DELETE" });
      router.refresh();
    } catch (e) {
      setMessage(getApiErrorMessage(e));
    } finally {
      setPendingId(undefined);
    }
  }
  if (!courses.length)
    return (
      <EmptyState
        icon={BookOpen}
        title="No courses yet"
        description="Create the first course to begin adding lessons and quizzes."
        action={
          canCreate ? (
            <Button asChild>
              <Link href={`${basePath}/new`}>
                <Plus className="size-4" />
                New course
              </Link>
            </Button>
          ) : undefined
        }
      />
    );
  return (
    <div>
      {message && (
        <p
          role="alert"
          className="mb-4 rounded-lg bg-destructive/10 p-3 text-sm text-destructive"
        >
          {message}
        </p>
      )}
      <div className="space-y-3">
        {courses.map((course) => (
          <Card key={course.id}>
            <CardContent className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center">
              <div className="min-w-0 flex-1">
                <h2 className="truncate font-semibold">{course.title}</h2>
                <p className="mt-1 line-clamp-1 text-sm text-muted-foreground">
                  {course.description}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button asChild variant="outline" size="sm">
                  <Link href={`${basePath}/${course.id}`}>
                    <MoreHorizontal className="size-4" />
                    Edit
                  </Link>
                </Button>
                <Button asChild variant="outline" size="sm">
                  <Link href={`${basePath}/${course.id}/lessons`}>Lessons</Link>
                </Button>
                <Button asChild variant="outline" size="sm">
                  <Link href={`${basePath}/${course.id}/quiz`}>Quiz</Link>
                </Button>
                <ConfirmDialog
                  trigger={
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label={`Delete ${course.title}`}
                    >
                      <Trash2 className="size-4 text-destructive" />
                    </Button>
                  }
                  title="Delete course?"
                  description={`This permanently deletes “${course.title}” and may affect enrolled students.`}
                  confirmLabel="Delete course"
                  destructive
                  pending={pendingId === String(course.id)}
                  onConfirm={() => remove(course)}
                />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
