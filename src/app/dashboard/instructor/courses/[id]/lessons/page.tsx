import { notFound } from "next/navigation";
import { LessonManager } from "@/components/lesson-manager";
import { PageHeader } from "@/components/page-header";
import { getCourse } from "@/lib/api/courses";
import { requireRole } from "@/lib/auth/session";
import { UserRole } from "@/types";
export default async function CourseLessonsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireRole([UserRole.Instructor]);
  const { id } = await params;
  const course = await getCourse(id);
  if (!course) notFound();
  return (
    <div>
      <PageHeader
        title={`${course.title}: lessons`}
        description="Order, create, and update course lessons."
      />
      <div className="mt-8">
        <LessonManager courseId={id} lessons={course.lessons ?? []} />
      </div>
    </div>
  );
}
