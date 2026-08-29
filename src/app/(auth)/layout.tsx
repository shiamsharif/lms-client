import Link from "next/link";
import { BookOpen } from "lucide-react";
export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="grid min-h-screen lg:grid-cols-2">
      <div className="flex flex-col px-5 py-6 sm:px-10">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <span className="rounded-lg bg-primary p-1.5 text-primary-foreground">
            <BookOpen className="size-5" />
          </span>
          Northstar
        </Link>
        <div className="mx-auto flex w-full max-w-md flex-1 items-center py-12">
          {children}
        </div>
      </div>
      <aside className="relative hidden overflow-hidden bg-primary p-12 text-primary-foreground lg:flex lg:flex-col lg:justify-end">
        <div className="absolute -right-24 -top-24 size-96 rounded-full border border-white/10" />
        <div className="absolute right-12 top-20 size-56 rounded-full border border-white/10" />
        <blockquote className="relative max-w-lg text-3xl font-medium leading-tight">
          “Learning sticks when progress feels visible and the next step is
          clear.”
        </blockquote>
        <p className="relative mt-5 text-sm text-white/65">
          Built for focused, practical growth.
        </p>
      </aside>
    </main>
  );
}
