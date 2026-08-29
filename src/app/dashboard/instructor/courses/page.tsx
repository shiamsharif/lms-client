import Link from "next/link";
import { Plus } from "lucide-react";
import { CourseManager } from "@/components/course-manager";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { getCourses } from "@/lib/api/courses";
import { requireRole } from "@/lib/auth/session";
import { UserRole } from "@/types";
export default async function InstructorCoursesPage() {
  await requireRole([UserRole.Instructor]);
  const courses = await getCourses({ own: true }).catch(() => []);
  const basePath = "/dashboard/instructor/courses";
  return (
    <div>
      <PageHeader
        title="My courses"
        description="Create and manage courses you own."
        actions={
          <Button asChild>
            <Link href={`${basePath}/new`}>
              <Plus className="size-4" />
              New course
            </Link>
          </Button>
        }
      />
      <div className="mt-8">
        <CourseManager courses={courses} basePath={basePath} />
      </div>
    </div>
  );
}
