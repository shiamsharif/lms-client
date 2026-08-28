import "server-only";
import { apiRequest } from "./client";
import { unwrapList, unwrapOne } from "./normalize";
import type { ManagedQuiz, Quiz, QuizResult } from "@/types";

export async function getQuiz(id: string) { return unwrapOne<Quiz>(await apiRequest(`/api/quizzes/${encodeURIComponent(id)}`, { authenticated: true })); }
export async function getCourseQuiz(courseId: string) {
  const quizzes = unwrapList<ManagedQuiz>(await apiRequest(`/api/quizzes?filters[course][id][$eq]=${encodeURIComponent(courseId)}&populate[questions][populate]=options`, { authenticated: true }));
  return quizzes[0] ?? null;
}
export async function getQuizResults() { return unwrapList<QuizResult>(await apiRequest("/api/quiz-results/me", { authenticated: true })); }
