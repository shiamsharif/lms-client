import { CourseEditor } from "@/components/course-editor";
import { PageHeader } from "@/components/page-header";
import { requireRole } from "@/lib/auth/session";
import { UserRole } from "@/types";
export default async function NewCoursePage() {
  await requireRole([UserRole.Instructor]);
  return (
    <div>
      <PageHeader
        title="Create course"
        description="Add the essentials now; lessons and a quiz can follow."
      />
      <div className="mt-8">
        <CourseEditor returnTo="/dashboard/instructor/courses" />
      </div>
    </div>
  );
}
