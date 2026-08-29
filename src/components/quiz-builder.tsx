"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, Save, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { browserApi } from "@/lib/api/browser";
import { getApiErrorMessage } from "@/lib/api/errors";
import type { ManagedQuiz } from "@/types";
type DraftQuestion = {
  prompt: string;
  options: string[];
  correctIndex: number;
};
export function QuizBuilder({
  courseId,
  quiz,
}: {
  courseId: string;
  quiz?: ManagedQuiz | null;
}) {
  const router = useRouter();
  const [title, setTitle] = useState(quiz?.title ?? "");
  const [questions, setQuestions] = useState<DraftQuestion[]>(
    quiz?.questions.map((q) => ({
      prompt: q.prompt,
      options: q.options.map((o) => o.text),
      correctIndex: Math.max(
        0,
        q.options.findIndex((o) => o.isCorrect),
      ),
    })) ?? [{ prompt: "", options: ["", ""], correctIndex: 0 }],
  );
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");
  function updateQuestion(index: number, patch: Partial<DraftQuestion>) {
    setQuestions((current) =>
      current.map((q, i) => (i === index ? { ...q, ...patch } : q)),
    );
  }
  async function save() {
    if (
      !title.trim() ||
      questions.some(
        (q) =>
          !q.prompt.trim() ||
          q.options.length < 2 ||
          q.options.some((o) => !o.trim()),
      )
    ) {
      setMessage(
        "Add a title and complete every question with at least two options.",
      );
      return;
    }
    setPending(true);
    setMessage("");
    try {
      await browserApi(
        quiz ? `/quizzes/${quiz.id}` : `/courses/${courseId}/quiz`,
        {
          method: quiz ? "PUT" : "POST",
          body: JSON.stringify({
            title,
            questions: questions.map((q) => ({
              question: q.prompt,
              options: q.options,
              correctAnswer: q.options[q.correctIndex],
            })),
          }),
        },
      );
      setMessage("Quiz saved successfully.");
      router.refresh();
    } catch (e) {
      setMessage(getApiErrorMessage(e));
    } finally {
      setPending(false);
    }
  }
  return (
    <div className="space-y-6">
      <div className="max-w-2xl space-y-2">
        <Label htmlFor="quiz-title">Quiz title</Label>
        <Input
          id="quiz-title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Course assessment"
        />
      </div>
      {questions.map((question, index) => (
        <Card key={index}>
          <CardContent className="space-y-4 p-6">
            <div className="flex items-center justify-between">
              <h2 className="font-semibold">Question {index + 1}</h2>
              {questions.length > 1 && (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() =>
                    setQuestions((q) => q.filter((_, i) => i !== index))
                  }
                >
                  <Trash2 className="size-4 text-destructive" />
                </Button>
              )}
            </div>
            <Input
              value={question.prompt}
              onChange={(e) =>
                updateQuestion(index, { prompt: e.target.value })
              }
              placeholder="Question text"
              aria-label={`Question ${index + 1}`}
            />
            <div className="space-y-2">
              {question.options.map((option, optionIndex) => (
                <div key={optionIndex} className="flex items-center gap-2">
                  <input
                    type="radio"
                    name={`correct-${index}`}
                    checked={question.correctIndex === optionIndex}
                    onChange={() =>
                      updateQuestion(index, { correctIndex: optionIndex })
                    }
                    aria-label={`Mark option ${optionIndex + 1} correct`}
                  />
                  <Input
                    value={option}
                    onChange={(e) => {
                      const options = [...question.options];
                      options[optionIndex] = e.target.value;
                      updateQuestion(index, { options });
                    }}
                    placeholder={`Option ${optionIndex + 1}`}
                  />
                  {question.options.length > 2 && (
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => {
                        const options = question.options.filter(
                          (_, i) => i !== optionIndex,
                        );
                        updateQuestion(index, {
                          options,
                          correctIndex: Math.min(
                            question.correctIndex,
                            options.length - 1,
                          ),
                        });
                      }}
                    >
                      <Trash2 className="size-4" />
                    </Button>
                  )}
                </div>
              ))}
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() =>
                updateQuestion(index, { options: [...question.options, ""] })
              }
            >
              <Plus className="size-4" />
              Add option
            </Button>
          </CardContent>
        </Card>
      ))}
      <Button
        variant="outline"
        onClick={() =>
          setQuestions((q) => [
            ...q,
            { prompt: "", options: ["", ""], correctIndex: 0 },
          ])
        }
      >
        <Plus className="size-4" />
        Add question
      </Button>
      {message && (
        <p className="text-sm text-muted-foreground" role="status">
          {message}
        </p>
      )}
      <div>
        <Button onClick={save} disabled={pending}>
          <Save className="size-4" />
          {pending ? "Saving…" : "Save quiz"}
        </Button>
      </div>
    </div>
  );
}
