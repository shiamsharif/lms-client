import { PageHeader } from "@/components/page-header";
import { ProgressTable } from "@/components/progress-table";
import { getProgress } from "@/lib/api/progress";
import { requireRole } from "@/lib/auth/session";
import { UserRole } from "@/types";
export default async function InstructorProgressPage() {
  await requireRole([UserRole.Instructor]);
  const records = await getProgress().catch(() => []);
  return (
    <div>
      <PageHeader
        title="Students & progress"
        description="Progress for students enrolled in your courses."
      />
      <div className="mt-8">
        <ProgressTable records={records} />
      </div>
    </div>
  );
}
