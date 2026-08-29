"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Edit3, FileText, Plus, Trash2 } from "lucide-react";
import { StatusBadge } from "@/components/badges";
import { ConfirmDialog } from "@/components/confirm-dialog";
import { EmptyState } from "@/components/empty-state";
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
import type { BlogPost } from "@/types";

function PostForm({ post, onDone }: { post?: BlogPost; onDone: () => void }) {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPending(true);
    const form = new FormData(e.currentTarget);
    const title = String(form.get("title"));
    const data = {
      title,
      slug:
        post?.slug ??
        title
          .toLowerCase()
          .trim()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-|-$/g, ""),
      body: String(form.get("body")),
      coverImageUrl: String(form.get("coverImageUrl") || "") || null,
      status: String(form.get("status")),
    };
    try {
      await browserApi(post ? `/blogs/${post.id}` : "/blogs", {
        method: post ? "PUT" : "POST",
        body: JSON.stringify(data),
      });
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
        <Input name="title" required defaultValue={post?.title} />
      </div>
      <div className="space-y-2">
        <Label>Body</Label>
        <Textarea
          name="body"
          required
          className="min-h-48"
          defaultValue={post?.body}
        />
      </div>
      <div className="space-y-2">
        <Label>Cover image URL</Label>
        <Input
          name="coverImageUrl"
          type="url"
          defaultValue={post?.coverImageUrl ?? ""}
        />
      </div>
      <div className="space-y-2">
        <Label>Status</Label>
        <select
          name="status"
          defaultValue={post?.status ?? "draft"}
          className="h-10 w-full rounded-lg border bg-background px-3 text-sm"
        >
          <option value="draft">Draft</option>
          <option value="published">Published</option>
        </select>
      </div>
      {error && <p className="text-sm text-destructive">{error}</p>}
      <Button disabled={pending}>{pending ? "Saving…" : "Save post"}</Button>
    </form>
  );
}
export function BlogManager({ posts }: { posts: BlogPost[] }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<BlogPost>();
  const [message, setMessage] = useState("");
  function done() {
    setOpen(false);
    setEditing(undefined);
    router.refresh();
  }
  async function remove(post: BlogPost) {
    try {
      await browserApi(`/blogs/${post.id}`, { method: "DELETE" });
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
              New post
            </Button>
          </DialogTrigger>
          <DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto">
            <DialogHeader>
              <DialogTitle>
                {editing ? "Edit post" : "New blog post"}
              </DialogTitle>
            </DialogHeader>
            <PostForm post={editing} onDone={done} />
          </DialogContent>
        </Dialog>
      </div>
      {message && <p className="mb-4 text-sm text-destructive">{message}</p>}
      {posts.length ? (
        <div className="divide-y overflow-hidden rounded-2xl border bg-card">
          {posts.map((post) => (
            <div
              key={post.id}
              className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center"
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <h2 className="truncate font-medium">{post.title}</h2>
                  <StatusBadge status={post.status} />
                </div>
                <p className="mt-1 line-clamp-1 text-sm text-muted-foreground">
                  {post.body}
                </p>
              </div>
              <div className="flex gap-1">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => {
                    setEditing(post);
                    setOpen(true);
                  }}
                >
                  <Edit3 className="size-4" />
                </Button>
                <ConfirmDialog
                  trigger={
                    <Button variant="ghost" size="icon">
                      <Trash2 className="size-4 text-destructive" />
                    </Button>
                  }
                  title="Delete post?"
                  description={`“${post.title}” will be permanently deleted.`}
                  confirmLabel="Delete"
                  destructive
                  onConfirm={() => remove(post)}
                />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <EmptyState
          icon={FileText}
          title="No blog posts"
          description="Create a draft and publish it when it is ready."
        />
      )}
    </div>
  );
}
