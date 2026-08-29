import { EmptyState } from "@/components/empty-state";
import { Progress } from "@/components/ui/progress";
import { Users } from "lucide-react";
import type { StudentProgress } from "@/types";
export function ProgressTable({ records }: { records: StudentProgress[] }) {
  if (!records.length)
    return (
      <EmptyState
        icon={Users}
        title="No progress records"
        description="Student progress will appear after learners enroll and begin completing lessons."
      />
    );
  return (
    <div className="overflow-x-auto rounded-2xl border bg-card">
      <table className="w-full min-w-[680px] text-left text-sm">
        <thead className="border-b bg-muted/40 text-xs uppercase text-muted-foreground">
          <tr>
            <th className="px-5 py-3">Student</th>
            <th className="px-5 py-3">Course</th>
            <th className="px-5 py-3">Completion</th>
            <th className="px-5 py-3">Progress</th>
          </tr>
        </thead>
        <tbody className="divide-y">
          {records.map((record) => (
            <tr key={record.id}>
              <td className="px-5 py-4">
                <p className="font-medium">{record.student.username}</p>
                <p className="text-xs text-muted-foreground">
                  {record.student.email}
                </p>
              </td>
              <td className="px-5 py-4">{record.course.title}</td>
              <td className="px-5 py-4 text-muted-foreground">
                {record.completedLessons} of {record.totalLessons}
              </td>
              <td className="w-48 px-5 py-4">
                <div className="mb-1 text-right text-xs font-medium">
                  {record.progress}%
                </div>
                <Progress value={record.progress} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
