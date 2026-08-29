import { notFound } from "next/navigation";
import { CourseEditor } from "@/components/course-editor";
import { PageHeader } from "@/components/page-header";
import { getCourse } from "@/lib/api/courses";
import { requireRole } from "@/lib/auth/session";
import { UserRole } from "@/types";
export default async function EditCoursePage({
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
        title="Edit course"
        description="Update course details and presentation."
      />
      <div className="mt-8">
        <CourseEditor
          course={course}
          returnTo="/dashboard/instructor/courses"
        />
      </div>
    </div>
  );
}
