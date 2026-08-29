import Link from "next/link";
import {
  ArrowRight,
  BookCheck,
  ChartNoAxesCombined,
  CirclePlay,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const benefits = [
  {
    icon: CirclePlay,
    title: "Learn at your pace",
    copy: "Focused lessons, clear navigation, and progress that picks up where you left off.",
  },
  {
    icon: BookCheck,
    title: "Practice with purpose",
    copy: "Apply each concept through structured quizzes and see verified results instantly.",
  },
  {
    icon: ChartNoAxesCombined,
    title: "See your momentum",
    copy: "Track completed lessons and course progress from one calm, useful dashboard.",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="overflow-hidden border-b">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 sm:py-28 lg:grid-cols-[1.15fr_.85fr] lg:px-8">
          <div className="flex flex-col justify-center">
            <span className="mb-5 w-fit rounded-full border bg-card px-3 py-1 text-sm text-primary">
              Skills that move your work forward
            </span>
            <h1 className="max-w-3xl text-4xl font-semibold tracking-[-0.04em] sm:text-6xl">
              Practical learning, built around your progress.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
              Northstar brings expert-led courses, focused lessons, and
              meaningful assessments together in one thoughtful learning
              experience.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg">
                <Link href="/courses">
                  Explore courses
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/signup">Create free account</Link>
              </Button>
            </div>
          </div>
          <div className="relative rounded-3xl bg-primary p-7 text-primary-foreground shadow-2xl shadow-primary/20 sm:p-10">
            <div className="absolute right-6 top-6 rounded-full bg-white/10 p-4">
              <Users className="size-8" />
            </div>
            <p className="text-sm text-white/70">Your learning plan</p>
            <h2 className="mt-3 max-w-xs text-3xl font-semibold">
              Frontend systems fundamentals
            </h2>
            <div className="mt-14 space-y-4">
              {[
                "Component architecture",
                "Accessible interactions",
                "Production delivery",
              ].map((item, index) => (
                <div
                  key={item}
                  className="flex items-center gap-4 rounded-xl bg-white/10 p-4"
                >
                  <span className="flex size-8 items-center justify-center rounded-full bg-white text-sm font-semibold text-primary">
                    {index + 1}
                  </span>
                  <span className="font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <p className="text-sm font-medium text-primary">
            Designed for real learning
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight">
            Everything you need to keep moving
          </h2>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {benefits.map(({ icon: Icon, title, copy }) => (
            <Card key={title}>
              <CardContent className="p-6">
                <span className="inline-flex rounded-xl bg-primary/10 p-3 text-primary">
                  <Icon className="size-5" />
                </span>
                <h3 className="mt-5 font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {copy}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </>
  );
}
