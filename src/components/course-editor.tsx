"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { LoaderCircle, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { browserApi } from "@/lib/api/browser";
import { getApiErrorMessage } from "@/lib/api/errors";
import type { Course } from "@/types";

export function CourseEditor({
  course,
  returnTo,
}: {
  course?: Course;
  returnTo: string;
}) {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setMessage("");
    const data = new FormData(event.currentTarget);
    const title = String(data.get("title"));
    const payload = {
      title,
      slug:
        course?.slug ??
        title
          .toLowerCase()
          .trim()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-|-$/g, ""),
      description: String(data.get("description")),
      coverImageUrl: String(data.get("coverImageUrl") || "") || null,
    };
    try {
      await browserApi(course ? `/courses/${course.id}` : "/courses", {
        method: course ? "PUT" : "POST",
        body: JSON.stringify(payload),
      });
      router.refresh();
      router.push(returnTo);
    } catch (e) {
      setMessage(getApiErrorMessage(e));
      setPending(false);
    }
  }
  return (
    <form
      onSubmit={submit}
      className="max-w-3xl space-y-6 rounded-2xl border bg-card p-6"
    >
      <div className="space-y-2">
        <Label htmlFor="title">Course title</Label>
        <Input
          id="title"
          name="title"
          required
          defaultValue={course?.title}
          placeholder="e.g. Modern frontend foundations"
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          name="description"
          required
          defaultValue={course?.description}
          placeholder="What will students learn?"
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="coverImageUrl">
          Cover image URL{" "}
          <span className="font-normal text-muted-foreground">(optional)</span>
        </Label>
        <Input
          id="coverImageUrl"
          name="coverImageUrl"
          type="url"
          defaultValue={course?.coverImageUrl ?? ""}
          placeholder="https://…"
        />
      </div>
      {message && (
        <p
          role="alert"
          className="rounded-lg bg-destructive/10 p-3 text-sm text-destructive"
        >
          {message}
        </p>
      )}
      <Button disabled={pending}>
        {pending ? (
          <LoaderCircle className="size-4 animate-spin" />
        ) : (
          <Save className="size-4" />
        )}
        {course ? "Save course" : "Create course"}
      </Button>
    </form>
  );
}
