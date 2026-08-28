import { notFound } from "next/navigation";
import { PageHeader } from "@/components/page-header";
import { QuizPlayer } from "@/components/quiz-player";
import { getQuiz } from "@/lib/api/quizzes";
import { requireRole } from "@/lib/auth/session";
import { UserRole } from "@/types";
export default async function QuizPage({ params }: { params: Promise<{ quizId:string }> }) { await requireRole([UserRole.Student]); const {quizId}=await params; const quiz=await getQuiz(quizId).catch(()=>null); if(!quiz)notFound(); return <div className="mx-auto max-w-3xl space-y-8"><PageHeader title={quiz.title} description={`${quiz.questions.length} questions. Choose one answer for each question.`}/><QuizPlayer quiz={quiz}/></div>; }
