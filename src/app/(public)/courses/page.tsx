import type { Metadata } from "next";
import { CourseCard } from "@/components/course-card";
import { EmptyState } from "@/components/empty-state";
import { PageHeader } from "@/components/page-header";
import { getCourses } from "@/lib/api/courses";
export const metadata: Metadata = { title: "Courses" };
export default async function CoursesPage() {
  const courses = await getCourses().catch(() => []);
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <PageHeader
        title="Explore courses"
        description="Build practical skills with focused lessons and clear progress."
      />
      <div className="mt-9">
        {courses.length ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {courses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        ) : (
          <EmptyState
            title="No courses available yet"
            description="Published courses will appear here as soon as they are ready."
          />
        )}
      </div>
    </div>
  );
}
