import {
  BookOpen,
  GraduationCap,
  ShieldCheck,
  UserCog,
  Users,
  Waypoints,
} from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { ProgressTable } from "@/components/progress-table";
import { StatCard } from "@/components/stat-card";
import { getPlatformStats } from "@/lib/api/admin";
import { getProgress } from "@/lib/api/progress";
import { requireRole } from "@/lib/auth/session";
import { UserRole } from "@/types";
const emptyStats = {
  totalUsers: 0,
  students: 0,
  instructors: 0,
  contentManagers: 0,
  totalCourses: 0,
  totalEnrollments: 0,
};
export default async function AdminDashboardPage() {
  await requireRole([UserRole.Admin]);
  const [stats, progress] = await Promise.all([
    getPlatformStats().catch(() => emptyStats),
    getProgress().catch(() => []),
  ]);
  return (
    <div className="space-y-8">
      <PageHeader
        title="Platform overview"
        description="Users, learning content, enrollments, and progress at a glance."
      />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard label="Total users" value={stats.totalUsers} icon={Users} />
        <StatCard
          label="Students"
          value={stats.students}
          icon={GraduationCap}
        />
        <StatCard
          label="Instructors"
          value={stats.instructors}
          icon={ShieldCheck}
        />
        <StatCard
          label="Content managers"
          value={stats.contentManagers}
          icon={UserCog}
        />
        <StatCard label="Courses" value={stats.totalCourses} icon={BookOpen} />
        <StatCard
          label="Enrollments"
          value={stats.totalEnrollments}
          icon={Waypoints}
        />
      </div>
      <section>
        <h2 className="mb-4 text-lg font-semibold">Recent progress</h2>
        <ProgressTable records={progress.slice(0, 8)} />
      </section>
    </div>
  );
}
