"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Circle,
  LoaderCircle,
  Lock,
  Menu,
  TriangleAlert,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { browserApi } from "@/lib/api/browser";
import { getApiErrorMessage } from "@/lib/api/errors";
import { cn } from "@/lib/utils";
import type { Course, Lesson } from "@/types";

function Video({ url, title }: { url: string; title: string }) {
  const youtube = url.match(
    /(?:youtube\.com\/watch\?v=|youtu\.be\/)([\w-]+)/,
  )?.[1];
  if (youtube)
    return (
      <div className="aspect-video overflow-hidden rounded-xl bg-black">
        <iframe
          className="size-full"
          src={`https://www.youtube-nocookie.com/embed/${youtube}`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  return (
    <video className="w-full rounded-xl bg-black" controls preload="metadata">
      <source src={url} />
      Your browser cannot play this video.
    </video>
  );
}

export function LessonPlayer({
  course,
  lesson,
  lessons,
  initialMessage = "",
}: {
  course: Course;
  lesson: Lesson;
  lessons: Lesson[];
  initialMessage?: string;
}) {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState(initialMessage);
  const [warning, setWarning] = useState(Boolean(initialMessage));
  const [navOpen, setNavOpen] = useState(false);
  const [completedLessonIds, setCompletedLessonIds] = useState(() =>
    lessons.filter((item) => item.completed).map((item) => String(item.id)),
  );
  const index = lessons.findIndex(
    (item) => String(item.id) === String(lesson.id),
  );
  const previous = lessons[index - 1];
  const next = lessons[index + 1];
  const lessonCompleted = completedLessonIds.includes(String(lesson.id));
  function showLockedMessage(itemIndex: number) {
    const required = lessons
      .slice(0, itemIndex)
      .find((item) => !completedLessonIds.includes(String(item.id)));
    setNavOpen(false);
    setWarning(true);
    setMessage(
      `Complete “${required?.title ?? "the previous lesson"}” first to unlock this lesson.`,
    );
  }
  async function complete() {
    if (pending || lessonCompleted) return;
    setPending(true);
    setMessage("");
    setWarning(false);
    try {
      await browserApi(`/lessons/${lesson.id}/complete`, { method: "POST" });
      setCompletedLessonIds((current) =>
        current.includes(String(lesson.id))
          ? current
          : [...current, String(lesson.id)],
      );
      setMessage("Lesson completed. The next lesson is now unlocked!");
      router.refresh();
    } catch (error) {
      setWarning(true);
      setMessage(getApiErrorMessage(error));
    } finally {
      setPending(false);
    }
  }
  const sidebar = (
    <>
      <div className="border-b p-5">
        <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
          Course
        </p>
        <h2 className="mt-1 font-semibold">{course.title}</h2>
      </div>
      <nav className="space-y-1 p-3">
        {lessons.map((item, itemIndex) => {
          const completed = completedLessonIds.includes(String(item.id));
          const locked = lessons
            .slice(0, itemIndex)
            .some(
              (previousLesson) =>
                !completedLessonIds.includes(String(previousLesson.id)),
            );
          const content = (
            <>
              {completed ? (
                <CheckCircle2 className="mt-0.5 size-4 shrink-0" />
              ) : locked ? (
                <Lock className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
              ) : (
                <Circle className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
              )}
              <span>
                <span className="block text-xs text-muted-foreground">
                  Lesson {itemIndex + 1}
                  {locked ? " · Locked" : ""}
                </span>
                {item.title}
              </span>
            </>
          );
          return locked ? (
            <button
              key={item.id}
              type="button"
              onClick={() => showLockedMessage(itemIndex)}
              className="flex w-full items-start gap-3 rounded-lg p-3 text-left text-sm text-muted-foreground hover:bg-muted"
            >
              {content}
            </button>
          ) : (
            <Link
              key={item.id}
              href={`/dashboard/my-courses/${course.id}/lessons/${item.id}`}
              onClick={() => setNavOpen(false)}
              className={cn(
                "flex items-start gap-3 rounded-lg p-3 text-sm hover:bg-muted",
                String(item.id) === String(lesson.id) &&
                  "bg-primary/10 text-primary",
              )}
            >
              {content}
            </Link>
          );
        })}
      </nav>
    </>
  );
  return (
    <div className="lesson-player -m-4 sm:-m-6 lg:-m-8">
      <div className="grid min-h-[calc(100vh-4rem)] lg:grid-cols-[280px_1fr]">
        <aside className="hidden border-r bg-card lg:block">{sidebar}</aside>
        {navOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <button
              className="absolute inset-0 bg-black/40"
              onClick={() => setNavOpen(false)}
              aria-label="Close lessons"
            />
            <aside className="relative h-full w-80 overflow-y-auto bg-card">
              {sidebar}
            </aside>
          </div>
        )}
        <article className="min-w-0 p-5 sm:p-8 lg:p-12">
          <Button
            className="mb-6 lg:hidden"
            variant="outline"
            size="sm"
            onClick={() => setNavOpen(true)}
          >
            <Menu className="size-4" />
            Lessons
          </Button>
          <div className="mx-auto max-w-4xl">
            <p className="text-sm font-medium text-primary">
              Lesson {index + 1} of {lessons.length}
            </p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
              {lesson.title}
            </h1>
            {message && (
              <div
                className={cn(
                  "mt-5 flex items-start gap-3 rounded-xl border p-4 text-sm",
                  warning
                    ? "border-amber-200 bg-amber-50 text-amber-800"
                    : "border-primary/20 bg-primary/5 text-primary",
                )}
                role="status"
                aria-live="polite"
              >
                {warning ? (
                  <TriangleAlert className="mt-0.5 size-4 shrink-0" />
                ) : (
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0" />
                )}
                <p>{message}</p>
              </div>
            )}
            <div className="mt-8 space-y-8">
              {lesson.videoUrl && (
                <Video url={lesson.videoUrl} title={lesson.title} />
              )}
              {lesson.content && (
                <div className="whitespace-pre-wrap text-base leading-8 text-foreground/85">
                  {lesson.content}
                </div>
              )}
              {!lesson.videoUrl && !lesson.content && (
                <p className="rounded-xl bg-muted p-5 text-muted-foreground">
                  This lesson does not have content yet.
                </p>
              )}
            </div>
            <div className="mt-12 flex flex-col gap-4 border-t pt-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <Button asChild variant="outline" disabled={!previous}>
                  {previous ? (
                    <Link
                      href={`/dashboard/my-courses/${course.id}/lessons/${previous.id}`}
                    >
                      <ArrowLeft className="size-4" />
                      Previous
                    </Link>
                  ) : (
                    <span>
                      <ArrowLeft className="size-4" />
                      Previous
                    </span>
                  )}
                </Button>
                <Button
                  onClick={complete}
                  disabled={pending || lessonCompleted}
                >
                  {pending ? (
                    <LoaderCircle className="size-4 animate-spin" />
                  ) : lessonCompleted ? (
                    <>
                      <CheckCircle2 className="size-4" />
                      Completed
                    </>
                  ) : (
                    <>
                      <Check className="size-4" />
                      Mark complete
                    </>
                  )}
                </Button>
                {next ? (
                  lessonCompleted ? (
                    <Button asChild variant="outline">
                      <Link
                        href={`/dashboard/my-courses/${course.id}/lessons/${next.id}`}
                      >
                        Next
                        <ArrowRight className="size-4" />
                      </Link>
                    </Button>
                  ) : (
                    <Button
                      variant="outline"
                      onClick={() => showLockedMessage(index + 1)}
                    >
                      <Lock className="size-4" />
                      Next
                    </Button>
                  )
                ) : (
                  <Button variant="outline" disabled>
                    <span>
                      Next
                      <ArrowRight className="size-4" />
                    </span>
                  </Button>
                )}
              </div>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
