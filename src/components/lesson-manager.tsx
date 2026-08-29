"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Edit3, Plus, Trash2 } from "lucide-react";
import { ConfirmDialog } from "@/components/confirm-dialog";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { browserApi } from "@/lib/api/browser";
import { getApiErrorMessage } from "@/lib/api/errors";
import type { Lesson } from "@/types";
function LessonForm({
  courseId,
  lesson,
  onDone,
}: {
  courseId: string;
  lesson?: Lesson;
  onDone: () => void;
}) {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPending(true);
    const form = new FormData(e.currentTarget);
    const data = {
      title: String(form.get("title")),
      content: String(form.get("content") || "") || null,
      videoUrl: String(form.get("videoUrl") || "") || null,
      position: Number(form.get("position")),
    };
    try {
      await browserApi(
        lesson ? `/lessons/${lesson.id}` : `/courses/${courseId}/lessons`,
        { method: lesson ? "PUT" : "POST", body: JSON.stringify(data) },
      );
      onDone();
    } catch (err) {
      setError(getApiErrorMessage(err));
      setPending(false);
    }
  }
  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="space-y-2">
        <Label>Title</Label>
        <Input name="title" required defaultValue={lesson?.title} />
      </div>
      <div className="space-y-2">
        <Label>Text content</Label>
        <Textarea name="content" defaultValue={lesson?.content ?? ""} />
      </div>
      <div className="space-y-2">
        <Label>
          Video URL{" "}
          <span className="font-normal text-muted-foreground">(optional)</span>
        </Label>
        <Input
          name="videoUrl"
          type="url"
          defaultValue={lesson?.videoUrl ?? ""}
        />
      </div>
      <div className="space-y-2">
        <Label>Position</Label>
        <Input
          name="position"
          type="number"
          min="1"
          required
          defaultValue={lesson?.position ?? 1}
        />
      </div>
      {error && <p className="text-sm text-destructive">{error}</p>}
      <Button disabled={pending}>{pending ? "Saving…" : "Save lesson"}</Button>
    </form>
  );
}
export function LessonManager({
  courseId,
  lessons,
}: {
  courseId: string;
  lessons: Lesson[];
}) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Lesson>();
  const [message, setMessage] = useState("");
  function done() {
    setOpen(false);
    setEditing(undefined);
    router.refresh();
  }
  async function remove(lesson: Lesson) {
    try {
      await browserApi(`/lessons/${lesson.id}`, { method: "DELETE" });
      router.refresh();
    } catch (e) {
      setMessage(getApiErrorMessage(e));
    }
  }
  return (
    <div>
      <div className="mb-5 flex justify-end">
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => setEditing(undefined)}>
              <Plus className="size-4" />
              Add lesson
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>
                {editing ? "Edit lesson" : "Add lesson"}
              </DialogTitle>
            </DialogHeader>
            <LessonForm courseId={courseId} lesson={editing} onDone={done} />
          </DialogContent>
        </Dialog>
      </div>
      {message && <p className="mb-4 text-sm text-destructive">{message}</p>}
      <div className="divide-y overflow-hidden rounded-2xl border bg-card">
        {[...lessons]
          .sort((a, b) => a.position - b.position)
          .map((lesson) => (
            <div key={lesson.id} className="flex items-center gap-4 p-5">
              <span className="flex size-8 items-center justify-center rounded-full bg-muted text-sm">
                {lesson.position}
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-medium">{lesson.title}</p>
                <p className="text-xs text-muted-foreground">
                  {lesson.videoUrl ? "Video" : "Text"} lesson
                </p>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => {
                  setEditing(lesson);
                  setOpen(true);
                }}
                aria-label="Edit lesson"
              >
                <Edit3 className="size-4" />
              </Button>
              <ConfirmDialog
                trigger={
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label="Delete lesson"
                  >
                    <Trash2 className="size-4 text-destructive" />
                  </Button>
                }
                title="Delete lesson?"
                description="Student progress tied to this lesson may also be affected."
                confirmLabel="Delete"
                destructive
                onConfirm={() => remove(lesson)}
              />
            </div>
          ))}
        {!lessons.length && (
          <p className="p-8 text-center text-sm text-muted-foreground">
            No lessons have been added.
          </p>
        )}
      </div>
    </div>
  );
}
