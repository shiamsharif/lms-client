import { notFound } from "next/navigation";
import { PageHeader } from "@/components/page-header";
import { QuizBuilder } from "@/components/quiz-builder";
import { getCourse } from "@/lib/api/courses";
import { getCourseQuiz } from "@/lib/api/quizzes";
import { requireRole } from "@/lib/auth/session";
import { UserRole } from "@/types";
export default async function CourseQuizPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireRole([UserRole.Instructor]);
  const { id } = await params;
  const [course, quiz] = await Promise.all([
    getCourse(id),
    getCourseQuiz(id).catch(() => null),
  ]);
  if (!course) notFound();
  return (
    <div>
      <PageHeader
        title={`${course.title}: quiz`}
        description="Build an MCQ assessment. Correct answers remain in management only."
      />
      <div className="mt-8">
        <QuizBuilder courseId={id} quiz={quiz} />
      </div>
    </div>
  );
}
