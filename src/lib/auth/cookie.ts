import "server-only";
import { cookies } from "next/headers";

export const AUTH_COOKIE = "lms_session";

export async function getAuthToken() {
  return (await cookies()).get(AUTH_COOKIE)?.value;
}

export async function setAuthToken(token: string) {
  (await cookies()).set(AUTH_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
}

export async function clearAuthToken() {
  (await cookies()).delete(AUTH_COOKIE);
}
