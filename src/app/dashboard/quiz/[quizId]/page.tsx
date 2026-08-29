import { notFound, redirect } from "next/navigation";
import { PageHeader } from "@/components/page-header";
import { QuizPlayer } from "@/components/quiz-player";
import { getStudentCourseQuiz } from "@/lib/api/quizzes";
import { getMyCourseProgress } from "@/lib/api/progress";
import { requireRole } from "@/lib/auth/session";
import { UserRole } from "@/types";
export default async function QuizPage({ params }: { params: Promise<{ quizId:string }> }) { await requireRole([UserRole.Student]); const {quizId:courseId}=await params; const [quiz,progress]=await Promise.all([getStudentCourseQuiz(courseId).catch(()=>null),getMyCourseProgress(courseId).catch(()=>null)]); if(!quiz)notFound(); if((progress?.totalLessons??0)>0&&(progress?.percentage??0)<100)redirect(`/dashboard/my-courses/${courseId}?quizLocked=1`); return <div className="mx-auto max-w-3xl space-y-8"><PageHeader title={quiz.title} description={`${quiz.questions.length} questions. Choose one answer for each question.`}/><QuizPlayer quiz={quiz}/></div>; }
