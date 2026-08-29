import { PageHeader } from "@/components/page-header";
import { ProgressTable } from "@/components/progress-table";
import { getProgress } from "@/lib/api/progress";
import { requireRole } from "@/lib/auth/session";
import { UserRole } from "@/types";
export default async function CourseStudentsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireRole([UserRole.Instructor]);
  const { id } = await params;
  const records = await getProgress(id).catch(() => []);
  return (
    <div>
      <PageHeader
        title="Course students"
        description="Enrollment and lesson completion for this course."
      />
      <div className="mt-8">
        <ProgressTable records={records} />
      </div>
    </div>
  );
}
