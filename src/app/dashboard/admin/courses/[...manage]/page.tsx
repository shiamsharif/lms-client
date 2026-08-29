import { CourseManagementRoute } from "@/components/course-management-route";
import { requireRole } from "@/lib/auth/session";
import { UserRole } from "@/types";
export default async function AdminCourseManagePage({
  params,
}: {
  params: Promise<{ manage: string[] }>;
}) {
  await requireRole([UserRole.Admin]);
  const { manage } = await params;
  return (
    <CourseManagementRoute
      segments={manage}
      basePath="/dashboard/admin/courses"
    />
  );
}
