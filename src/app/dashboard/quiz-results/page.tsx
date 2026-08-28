import { BarChart3 } from "lucide-react";
import { EmptyState } from "@/components/empty-state";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { getQuizResults } from "@/lib/api/quizzes";
import { requireRole } from "@/lib/auth/session";
import { formatDate } from "@/lib/utils";
import { UserRole } from "@/types";
export default async function QuizResultsPage(){await requireRole([UserRole.Student]);const results=await getQuizResults().catch(()=>[]);return <div><PageHeader title="Quiz results" description="Your backend-verified assessment history."/><div className="mt-8 space-y-4">{results.length?results.map(result=><Card key={result.id}><CardContent className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between"><div><h2 className="font-medium">{result.quizTitle}</h2><p className="mt-1 text-sm text-muted-foreground">{formatDate(result.submittedAt)}</p></div><div className="flex items-baseline gap-3"><strong className="text-2xl text-primary">{result.percentage}%</strong><span className="text-sm text-muted-foreground">{result.score}/{result.totalQuestions}</span></div></CardContent></Card>):<EmptyState icon={BarChart3} title="No quiz results yet" description="Completed quizzes and verified scores will appear here."/>}</div></div>}
