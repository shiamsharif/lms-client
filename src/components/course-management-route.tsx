import { notFound } from "next/navigation";
import { CourseEditor } from "@/components/course-editor";
import { LessonManager } from "@/components/lesson-manager";
import { PageHeader } from "@/components/page-header";
import { QuizBuilder } from "@/components/quiz-builder";
import { getCourse } from "@/lib/api/courses";
import { getCourseQuiz } from "@/lib/api/quizzes";
export async function CourseManagementRoute({
  segments,
  basePath,
}: {
  segments: string[];
  basePath: string;
}) {
  if (segments.length === 1 && segments[0] === "new")
    return (
      <div>
        <PageHeader
          title="Create course"
          description="Add course details, then build its lessons and quiz."
        />
        <div className="mt-8">
          <CourseEditor returnTo={basePath} />
        </div>
      </div>
    );
  const [id, section] = segments;
  if (!id || segments.length > 2) notFound();
  const course = await getCourse(id);
  if (!course) notFound();
  if (!section)
    return (
      <div>
        <PageHeader
          title="Edit course"
          description="Update course details and presentation."
        />
        <div className="mt-8">
          <CourseEditor course={course} returnTo={basePath} />
        </div>
      </div>
    );
  if (section === "lessons")
    return (
      <div>
        <PageHeader
          title={`${course.title}: lessons`}
          description="Create, edit, order, and remove lessons."
        />
        <div className="mt-8">
          <LessonManager courseId={id} lessons={course.lessons ?? []} />
        </div>
      </div>
    );
  if (section === "quiz") {
    const quiz = await getCourseQuiz(id).catch(() => null);
    return (
      <div>
        <PageHeader
          title={`${course.title}: quiz`}
          description="Create or update the course assessment."
        />
        <div className="mt-8">
          <QuizBuilder courseId={id} quiz={quiz} />
        </div>
      </div>
    );
  }
  notFound();
}
