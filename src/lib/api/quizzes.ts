import "server-only";
import { apiRequest } from "./client";
import { unwrapList, unwrapOne } from "./normalize";
import type { ManagedQuiz, Quiz, QuizResult } from "@/types";

interface ApiQuizQuestion {
  id: number | string;
  question: string;
  options: string[];
  correctAnswer?: string;
}
interface ApiQuiz {
  id: number | string;
  title: string;
  questions: ApiQuizQuestion[];
}
interface ApiQuizAttempt {
  id: number | string;
  quiz?: { title?: string } | null;
  score: number;
  totalQuestions: number;
  submittedAt?: string | null;
}

function normalizeStudentQuiz(quiz: ApiQuiz, courseId: string): Quiz {
  return {
    id: quiz.id,
    title: quiz.title,
    courseId,
    questions: quiz.questions.map((question) => ({
      id: question.id,
      prompt: question.question,
      options: question.options.map((text, index) => ({
        id: `${question.id}-${index}`,
        text,
      })),
    })),
  };
}

function normalizeManagedQuiz(quiz: ApiQuiz): ManagedQuiz {
  return {
    id: quiz.id,
    title: quiz.title,
    questions: quiz.questions.map((question) => ({
      id: question.id,
      prompt: question.question,
      options: question.options.map((text, index) => ({
        id: `${question.id}-${index}`,
        text,
        isCorrect: text === question.correctAnswer,
      })),
    })),
  };
}

export async function getStudentCourseQuiz(courseId: string) {
  const quiz = unwrapOne<ApiQuiz>(
    await apiRequest(`/api/courses/${encodeURIComponent(courseId)}/quiz`, {
      authenticated: true,
    }),
  );
  return normalizeStudentQuiz(quiz, courseId);
}

export async function getCourseQuiz(courseId: string) {
  const quiz = unwrapOne<ApiQuiz>(
    await apiRequest(
      `/api/management/courses/${encodeURIComponent(courseId)}/quiz`,
      { authenticated: true },
    ),
  );
  return normalizeManagedQuiz(quiz);
}
export async function getQuizResults(): Promise<QuizResult[]> {
  const attempts = unwrapList<ApiQuizAttempt>(
    await apiRequest("/api/me/quiz-attempts", { authenticated: true }),
  );
  return attempts.map((attempt) => ({
    id: attempt.id,
    quizTitle: attempt.quiz?.title ?? "Course quiz",
    score: attempt.score,
    totalQuestions: attempt.totalQuestions,
    percentage: attempt.totalQuestions
      ? Math.round((attempt.score / attempt.totalQuestions) * 100)
      : 0,
    submittedAt: attempt.submittedAt,
  }));
}
