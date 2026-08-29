"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, BookOpen, LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { browserApi } from "@/lib/api/browser";
import { ApiError, getApiErrorMessage } from "@/lib/api/errors";

export function EnrollButton({
  courseId,
  courseSlug,
  enrolled = false,
}: {
  courseId: string | number;
  courseSlug: string;
  enrolled?: boolean;
}) {
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");
  const router = useRouter();
  async function enroll() {
    if (pending) return;
    if (enrolled) {
      router.push(`/dashboard/my-courses/${courseId}`);
      return;
    }
    setPending(true);
    setMessage("");
    try {
      await browserApi(
        `/courses/${encodeURIComponent(String(courseId))}/enroll`,
        { method: "POST" },
      );
      setMessage("You’re enrolled. Opening your course…");
      router.push(`/dashboard/my-courses/${courseId}`);
      router.refresh();
    } catch (error) {
      if (error instanceof ApiError && error.status === 401) {
        router.push(
          `/login?next=${encodeURIComponent(`/courses/${courseSlug}`)}`,
        );
        return;
      }
      if (error instanceof ApiError && error.status === 409) {
        router.push(`/dashboard/my-courses/${courseId}`);
        return;
      }
      setMessage(getApiErrorMessage(error));
    } finally {
      setPending(false);
    }
  }
  return (
    <div>
      <Button size="lg" onClick={enroll} disabled={pending} className="w-full">
        {pending ? (
          <>
            <LoaderCircle className="size-4 animate-spin" />
            Enrolling…
          </>
        ) : enrolled ? (
          <>
            <BookOpen className="size-4" />
            Continue learning
            <ArrowRight className="ml-auto size-4" />
          </>
        ) : (
          <>
            Enroll in course
            <ArrowRight className="ml-auto size-4" />
          </>
        )}
      </Button>
      {message && (
        <p
          aria-live="polite"
          className="mt-3 text-center text-sm text-muted-foreground"
        >
          {message}
        </p>
      )}
    </div>
  );
}
