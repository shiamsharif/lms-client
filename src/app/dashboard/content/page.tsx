import { PageHeader } from "@/components/page-header";
import { ProgressTable } from "@/components/progress-table";
import { getProgress } from "@/lib/api/progress";
import { requireRole } from "@/lib/auth/session";
import { UserRole } from "@/types";
export default async function ContentProgressPage() {
  await requireRole([UserRole.ContentManager]);
  const records = await getProgress().catch(() => []);
  return (
    <div>
      <PageHeader
        title="Student progress"
        description="Completion across all managed courses."
      />
      <div className="mt-8">
        <ProgressTable records={records} />
      </div>
    </div>
  );
}
