"use client";

import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Circle,
  LoaderCircle,
  RotateCcw,
  Trophy,
  XCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { browserApi } from "@/lib/api/browser";
import { getApiErrorMessage } from "@/lib/api/errors";
import { cn, formatDate } from "@/lib/utils";
import type { Quiz, QuizResult } from "@/types";

interface AnswerReview {
  questionId: number | string;
  selectedAnswer: string | null;
  correctAnswer: string;
  isCorrect: boolean;
}

type SubmittedResult = Omit<QuizResult, "percentage" | "quizTitle"> & {
  review: AnswerReview[];
};
type DisplayResult = QuizResult & { review: AnswerReview[] };

function resultMessage(score: number) {
  if (score <= 3)
    return {
      title: "Keep learning—you’re just getting started!",
      description:
        "Review the lessons, focus on the answers below, and try again when you’re ready.",
    };
  if (score <= 5)
    return {
      title: "Good start—keep building your skills!",
      description:
        "You understand some key ideas. A quick lesson review can help you improve your score.",
    };
  if (score <= 7)
    return {
      title: "Nice work—you have a solid understanding!",
      description:
        "You’re close to mastering this course. Review the missed answers to fill the remaining gaps.",
    };
  return {
    title: "Excellent work—you mastered the quiz!",
    description:
      "You demonstrated a strong understanding of the course material.",
  };
}

export function QuizPlayer({ quiz }: { quiz: Quiz }) {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [currentIndex, setCurrentIndex] = useState(0);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<DisplayResult | null>(null);
  const currentQuestion = quiz.questions[currentIndex];
  const answeredCount = Object.keys(answers).length;

  async function submit() {
    const missingIndex = quiz.questions.findIndex(
      (question) =>
        question.required !== false && !answers[String(question.id)],
    );
    if (missingIndex >= 0) {
      setCurrentIndex(missingIndex);
      setError(
        `Answer all required questions (${quiz.questions.length - answeredCount} remaining).`,
      );
      return;
    }
    setPending(true);
    setError("");
    try {
      const response = await browserApi<
        { data: SubmittedResult } | SubmittedResult
      >(`/quizzes/${quiz.id}/submit`, {
        method: "POST",
        body: JSON.stringify({
          answers: Object.entries(answers).map(([questionId, optionId]) => {
            const question = quiz.questions.find(
              (item) => String(item.id) === questionId,
            );
            const answer =
              question?.options.find((option) => String(option.id) === optionId)
                ?.text ?? "";
            return { questionId: Number(questionId), answer };
          }),
        }),
      });
      const data = (
        "data" in response ? response.data : response
      ) as SubmittedResult;
      setResult({
        ...data,
        quizTitle: quiz.title,
        percentage: data.totalQuestions
          ? Math.round((data.score / data.totalQuestions) * 100)
          : 0,
      });
    } catch (submissionError) {
      setError(getApiErrorMessage(submissionError));
    } finally {
      setPending(false);
    }
  }

  function tryAgain() {
    setAnswers({});
    setCurrentIndex(0);
    setError("");
    setResult(null);
  }

  if (result) {
    const feedback = resultMessage(result.score);
    return (
      <div className="space-y-8">
        <Card className="overflow-hidden">
          <div className="bg-primary px-6 py-8 text-center text-primary-foreground">
            <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-white/15">
              <Trophy className="size-7" />
            </span>
            <p className="mt-4 text-sm text-white/75">Quiz completed</p>
            <p className="mt-1 text-5xl font-semibold tracking-tight">
              {result.percentage}%
            </p>
            <p className="mt-2 text-sm text-white/80">
              {result.score} of {result.totalQuestions} answers correct
            </p>
          </div>
          <CardContent className="p-6 text-center sm:p-8">
            <h2 className="text-xl font-semibold">{feedback.title}</h2>
            <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-muted-foreground">
              {feedback.description}
            </p>
            {result.submittedAt && (
              <p className="mt-4 text-xs text-muted-foreground">
                Submitted {formatDate(result.submittedAt)}
              </p>
            )}
            <Button className="mt-6" variant="outline" onClick={tryAgain}>
              <RotateCcw className="size-4" />
              Try again
            </Button>
          </CardContent>
        </Card>

        <section>
          <div className="mb-4 flex items-end justify-between gap-4">
            <div>
              <h2 className="text-xl font-semibold">Review your answers</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                See what you answered and learn from every question.
              </p>
            </div>
            <span className="shrink-0 text-sm font-medium text-primary">
              {result.score}/{result.totalQuestions} correct
            </span>
          </div>
          <div className="space-y-4">
            {quiz.questions.map((question, index) => {
              const review = result.review.find(
                (item) => String(item.questionId) === String(question.id),
              );
              return (
                <Card
                  key={question.id}
                  className={cn(
                    "overflow-hidden border-l-4",
                    review?.isCorrect
                      ? "border-l-emerald-600"
                      : "border-l-destructive",
                  )}
                >
                  <CardContent className="p-5 sm:p-6">
                    <div className="flex items-start gap-3">
                      {review?.isCorrect ? (
                        <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-emerald-700" />
                      ) : (
                        <XCircle className="mt-0.5 size-5 shrink-0 text-destructive" />
                      )}
                      <div className="min-w-0 flex-1">
                        <p className="font-medium">
                          <span className="mr-2 text-muted-foreground">
                            {index + 1}.
                          </span>
                          {question.prompt}
                        </p>
                        <div className="mt-4 space-y-2">
                          {question.options.map((option) => {
                            const isCorrect =
                              option.text === review?.correctAnswer;
                            const isSelected =
                              option.text === review?.selectedAnswer;
                            return (
                              <div
                                key={option.id}
                                className={cn(
                                  "flex items-center gap-3 rounded-xl border px-4 py-3 text-sm",
                                  isCorrect &&
                                    "border-emerald-200 bg-emerald-100 text-emerald-700",
                                  isSelected &&
                                    !isCorrect &&
                                    "border-destructive/30 bg-destructive/10 text-destructive",
                                )}
                              >
                                {isCorrect ? (
                                  <CheckCircle2 className="size-4 shrink-0" />
                                ) : isSelected ? (
                                  <XCircle className="size-4 shrink-0" />
                                ) : (
                                  <Circle className="size-4 shrink-0 text-muted-foreground" />
                                )}
                                <span className="flex-1">{option.text}</span>
                                {isCorrect && (
                                  <span className="text-xs font-semibold">
                                    Correct answer
                                  </span>
                                )}
                                {isSelected && !isCorrect && (
                                  <span className="text-xs font-semibold">
                                    Your answer
                                  </span>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>
      </div>
    );
  }

  if (!currentQuestion) return null;
  const selectedAnswer = answers[String(currentQuestion.id)];
  const completion = quiz.questions.length
    ? Math.round((answeredCount / quiz.questions.length) * 100)
    : 0;

  return (
    <div className="space-y-5">
      <Card>
        <CardContent className="p-5 sm:p-6">
          <div className="flex items-center justify-between gap-4 text-sm">
            <span className="font-medium">
              Question {currentIndex + 1} of {quiz.questions.length}
            </span>
            <span className="text-muted-foreground">
              {answeredCount} answered
            </span>
          </div>
          <Progress value={completion} className="mt-3" />
          <div
            className="mt-5 flex flex-wrap gap-2"
            aria-label="Quiz questions"
          >
            {quiz.questions.map((question, index) => {
              const answered = Boolean(answers[String(question.id)]);
              return (
                <button
                  key={question.id}
                  type="button"
                  onClick={() => {
                    setCurrentIndex(index);
                    setError("");
                  }}
                  className={cn(
                    "flex size-9 cursor-pointer items-center justify-center rounded-full border text-xs font-semibold transition-colors",
                    index === currentIndex
                      ? "border-primary bg-primary text-primary-foreground"
                      : answered
                        ? "border-primary/30 bg-primary/10 text-primary"
                        : "bg-background text-muted-foreground hover:bg-muted",
                  )}
                  aria-label={`Go to question ${index + 1}`}
                >
                  {answered && index !== currentIndex ? (
                    <CheckCircle2 className="size-4" />
                  ) : (
                    index + 1
                  )}
                </button>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <Card className="overflow-hidden">
        <div className="border-b bg-muted/30 px-5 py-4 text-xs font-medium uppercase tracking-wider text-muted-foreground">
          Select one answer
        </div>
        <CardContent className="p-5 sm:p-8">
          <fieldset>
            <legend className="text-lg font-semibold leading-7">
              <span className="mr-2 text-primary">{currentIndex + 1}.</span>
              {currentQuestion.prompt}
            </legend>
            <div className="mt-6 space-y-3">
              {currentQuestion.options.map((option, optionIndex) => {
                const selected = selectedAnswer === String(option.id);
                return (
                  <label
                    key={option.id}
                    className={cn(
                      "flex cursor-pointer items-center gap-4 rounded-xl border p-4 text-sm transition-all hover:border-primary/40 hover:bg-muted/40",
                      selected &&
                        "border-primary bg-primary/5 ring-1 ring-primary",
                    )}
                  >
                    <input
                      type="radio"
                      className="sr-only"
                      name={`question-${currentQuestion.id}`}
                      value={String(option.id)}
                      checked={selected}
                      onChange={() => {
                        setAnswers((current) => ({
                          ...current,
                          [String(currentQuestion.id)]: String(option.id),
                        }));
                        setError("");
                      }}
                    />
                    <span
                      className={cn(
                        "flex size-8 shrink-0 items-center justify-center rounded-full border text-xs font-semibold",
                        selected
                          ? "border-primary bg-primary text-primary-foreground"
                          : "bg-background text-muted-foreground",
                      )}
                    >
                      {String.fromCharCode(65 + optionIndex)}
                    </span>
                    <span className="flex-1">{option.text}</span>
                    {selected && (
                      <CheckCircle2 className="size-5 shrink-0 text-primary" />
                    )}
                  </label>
                );
              })}
            </div>
          </fieldset>
        </CardContent>
      </Card>

      {error && (
        <p
          role="alert"
          className="rounded-xl border border-destructive/20 bg-destructive/10 p-4 text-sm text-destructive"
        >
          {error}
        </p>
      )}
      <div className="flex items-center justify-between gap-3">
        <Button
          variant="outline"
          onClick={() => {
            setCurrentIndex((index) => Math.max(0, index - 1));
            setError("");
          }}
          disabled={currentIndex === 0}
        >
          <ArrowLeft className="size-4" />
          Previous
        </Button>
        {currentIndex < quiz.questions.length - 1 ? (
          <Button
            onClick={() => {
              setCurrentIndex((index) =>
                Math.min(quiz.questions.length - 1, index + 1),
              );
              setError("");
            }}
          >
            Next question
            <ArrowRight className="size-4" />
          </Button>
        ) : (
          <Button onClick={submit} disabled={pending}>
            {pending ? (
              <>
                <LoaderCircle className="size-4 animate-spin" />
                Submitting…
              </>
            ) : (
              <>
                Submit quiz
                <CheckCircle2 className="size-4" />
              </>
            )}
          </Button>
        )}
      </div>
    </div>
  );
}
