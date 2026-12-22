import "server-only";
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

const COOKIE = "lkg-admin";
const DAYS = 30;
const MIN_LENGTH = 10;

const password = process.env.ADMIN_PASSWORD ?? "";

/** The admin page stays closed until a long enough password is set in Vercel. */
export const adminReady = password.length >= MIN_LENGTH;

const digest = (text: string) => createHash("sha256").update(text).digest();
const sign = (text: string) =>
  createHmac("sha256", digest(`local-khaja-ghar:${password}`)).update(text).digest("hex");
const same = (a: string, b: string) => timingSafeEqual(digest(a), digest(b));

export async function signIn(attempt: string) {
  if (!adminReady || !same(attempt, password)) return false;
  const expires = String(Date.now() + DAYS * 86_400_000);
  (await cookies()).set(COOKIE, `${expires}.${sign(expires)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/admin",
    maxAge: DAYS * 86_400,
  });
  return true;
}

export async function signOut() {
  (await cookies()).delete({ name: COOKIE, path: "/admin" });
}

/** Changing the password in Vercel signs every device out. */
export async function isSignedIn() {
  if (!adminReady) return false;
  const [expires, signature] = ((await cookies()).get(COOKIE)?.value ?? "").split(".");
  if (!expires || !signature) return false;
  return same(signature, sign(expires)) && Number(expires) > Date.now();
}
