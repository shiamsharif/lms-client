import type { Metadata } from "next";
import { AuthForm } from "@/components/auth-form";
export const metadata: Metadata = { title: "Create account" };
export default function SignupPage() {
  return (
    <div className="w-full">
      <h1 className="text-3xl font-semibold tracking-tight">Start learning</h1>
      <p className="mb-8 mt-2 text-muted-foreground">
        Create your student account. It only takes a minute.
      </p>
      <AuthForm mode="signup" />
    </div>
  );
}
