"use server";

import { redirect } from "next/navigation";
import { clearAuthToken, setAuthToken } from "./cookie";
import { login, signup } from "@/lib/api/auth";
import { getApiErrorMessage } from "@/lib/api/errors";
import { UserRole } from "@/types";

export interface AuthActionState {
  error?: string;
  fields?: {
    identifier?: string;
    username?: string;
    email?: string;
    role?: UserRole;
  };
}

function safeNext(value: FormDataEntryValue | null) {
  const path = typeof value === "string" ? value : "/dashboard";
  return path.startsWith("/") && !path.startsWith("//") ? path : "/dashboard";
}

export async function loginAction(
  _: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const identifier = String(formData.get("identifier") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  if (!identifier || !password)
    return {
      error: "Email and password are required.",
      fields: { identifier },
    };
  try {
    const { token } = await login(identifier, password);
    await setAuthToken(token);
  } catch (error) {
    return { error: getApiErrorMessage(error), fields: { identifier } };
  }
  redirect(safeNext(formData.get("next")));
}

export async function signupAction(
  _: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const username = String(formData.get("username") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const role = String(formData.get("role") ?? "") as UserRole;
  const inviteCode = String(formData.get("inviteCode") ?? "").trim();
  if (
    !username ||
    !email ||
    password.length < 8 ||
    !Object.values(UserRole).includes(role)
  )
    return {
      error:
        "Enter a name, valid email, password of at least 8 characters, and role.",
      fields: { username, email, role },
    };
  if (role !== UserRole.Student && !inviteCode)
    return {
      error: `An invitation code is required for ${role.toLowerCase().replaceAll("_", " ")}.`,
      fields: { username, email, role },
    };
  try {
    const { token } = await signup(
      username,
      email,
      password,
      role,
      inviteCode,
    );
    await setAuthToken(token);
  } catch (error) {
    return {
      error: getApiErrorMessage(error),
      fields: { username, email, role },
    };
  }
  redirect("/dashboard");
}

export async function logoutAction() {
  await clearAuthToken();
  redirect("/");
}
