"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { browserApi } from "@/lib/api/browser";
import { getApiErrorMessage } from "@/lib/api/errors";

export function EnrollButton({ courseId, enrolled = false }: { courseId: string | number; enrolled?: boolean }) {
  const [pending, setPending] = useState(false); const [message, setMessage] = useState(""); const router = useRouter();
  async function enroll() { if (pending || enrolled) return; setPending(true); setMessage(""); try { await browserApi("/enrollments", { method: "POST", body: JSON.stringify({ data: { course: courseId } }) }); setMessage("You’re enrolled. Opening your course…"); router.refresh(); router.push(`/dashboard/my-courses/${courseId}`); } catch (error) { setMessage(getApiErrorMessage(error)); } finally { setPending(false); } }
  return <div><Button size="lg" onClick={enroll} disabled={pending || enrolled} className="w-full sm:w-auto">{pending ? <LoaderCircle className="size-4 animate-spin" /> : enrolled ? <><CheckCircle2 className="size-4" />Already enrolled</> : "Enroll in course"}</Button>{message && <p aria-live="polite" className="mt-3 text-sm text-muted-foreground">{message}</p>}</div>;
}
