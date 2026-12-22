"use client";

import { useActionState } from "react";
import { signInAction } from "@/app/admin/actions";
import { LogoMark } from "../Tapari";

export function SignInForm({ ready }: { ready: boolean }) {
  const [error, action, pending] = useActionState(signInAction, "");
  return (
    <main className="grid min-h-dvh place-items-center bg-forest px-5 text-cream">
      <div className="w-full max-w-sm">
        <LogoMark className="size-12 text-amber" />
        <h1 className="mt-4 text-4xl">Admin</h1>
        {ready ? (
          <form action={action} className="mt-6">
            <label htmlFor="password" className="mb-1.5 block font-bold">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              className="field text-charcoal"
            />
            {error && (
              <p role="alert" className="mt-2 font-bold text-amber">
                {error}
              </p>
            )}
            <button type="submit" disabled={pending} className="btn btn-ember mt-5 w-full disabled:opacity-60">
              {pending ? "Signing in" : "Sign in"}
            </button>
          </form>
        ) : (
          <p className="mt-4 text-lg">
            Set ADMIN_PASSWORD (10 characters or more) in Vercel, then redeploy.
          </p>
        )}
      </div>
    </main>
  );
}
