import type { Metadata } from "next";
import Link from "next/link";
import { AuthShell } from "../auth-shell";
import { LoginForm } from "./login-form";

export const metadata: Metadata = { title: "Sign in" };

export default function LoginPage() {
  return (
    <AuthShell>
      <p className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-electric">
        Continue your work
      </p>
      <h1 className="display mt-3 text-4xl text-slate-900 sm:text-5xl">Welcome back.</h1>
      <p className="mt-3 text-sm leading-relaxed text-slate-500">
        Sign in to see what needs attention across your projects.
      </p>

      <div className="mt-7">
        <LoginForm />
      </div>

      <p className="mt-7 text-center text-sm text-slate-500">
        Don&apos;t have an account?{" "}
        <Link
          href="/register"
          className="font-semibold text-electric underline-offset-4 hover:text-slate-900 hover:underline"
        >
          Sign up
        </Link>
      </p>
    </AuthShell>
  );
}
