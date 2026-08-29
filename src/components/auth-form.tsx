"use client";
import Link from "next/link";
import { useActionState } from "react";
import { ArrowRight, LoaderCircle } from "lucide-react";
import {
  loginAction,
  signupAction,
  type AuthActionState,
} from "@/lib/auth/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const initialState: AuthActionState = {};
export function AuthForm({
  mode,
  next,
}: {
  mode: "login" | "signup";
  next?: string;
}) {
  const action = mode === "login" ? loginAction : signupAction;
  const [state, formAction, pending] = useActionState(action, initialState);
  const signup = mode === "signup";
  return (
    <form action={formAction} className="space-y-5">
      {next && <input type="hidden" name="next" value={next} />}
      {signup && (
        <div className="space-y-2">
          <Label htmlFor="username">Full name</Label>
          <Input
            id="username"
            name="username"
            autoComplete="name"
            required
            defaultValue={state.fields?.username}
            placeholder="Alex Morgan"
          />
        </div>
      )}
      <div className="space-y-2">
        <Label htmlFor="identifier">Email address</Label>
        <Input
          id={signup ? "email" : "identifier"}
          name={signup ? "email" : "identifier"}
          type="email"
          autoComplete="email"
          required
          defaultValue={signup ? state.fields?.email : state.fields?.identifier}
          placeholder="alex@example.com"
        />
      </div>
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label htmlFor="password">Password</Label>
          {!signup && (
            <span className="text-xs text-muted-foreground">
              Use your Strapi account
            </span>
          )}
        </div>
        <Input
          id="password"
          name="password"
          type="password"
          autoComplete={signup ? "new-password" : "current-password"}
          minLength={signup ? 8 : undefined}
          required
        />
      </div>
      {state.error && (
        <p
          role="alert"
          className="rounded-lg bg-destructive/10 px-3 py-2.5 text-sm text-destructive"
        >
          {state.error}
        </p>
      )}
      <Button className="w-full" size="lg" disabled={pending}>
        {pending ? (
          <LoaderCircle className="size-4 animate-spin" />
        ) : (
          <>
            {signup ? "Create account" : "Login"}
            <ArrowRight className="size-4" />
          </>
        )}
      </Button>
      {signup && (
        <div className="rounded-xl border bg-muted/40 p-4 text-sm">
          <p className="font-medium">Account roles</p>
          <p className="mt-1 leading-6 text-muted-foreground">
            New accounts begin as Student. An Admin or Content Manager can
            assign Admin, Content Manager, Instructor, or Student access from
            Users &amp; roles.
          </p>
        </div>
      )}
      <p className="text-center text-sm text-muted-foreground">
        {signup ? "Already have an account?" : "New to Northstar?"}{" "}
        <Link
          className="font-medium text-primary hover:underline"
          href={signup ? "/login" : "/signup"}
        >
          {signup ? "Login" : "Sign up"}
        </Link>
      </p>
    </form>
  );
}
