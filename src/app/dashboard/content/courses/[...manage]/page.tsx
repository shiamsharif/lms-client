import { CourseManagementRoute } from "@/components/course-management-route";
import { requireRole } from "@/lib/auth/session";
import { UserRole } from "@/types";
export default async function ContentCourseManagePage({
  params,
}: {
  params: Promise<{ manage: string[] }>;
}) {
  await requireRole([UserRole.ContentManager]);
  const { manage } = await params;
  return (
    <CourseManagementRoute
      segments={manage}
      basePath="/dashboard/content/courses"
    />
  );
}
