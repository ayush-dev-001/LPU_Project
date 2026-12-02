import type { Metadata } from "next";
import Link from "next/link";
import { AuthShell } from "../auth-shell";
import { RegisterForm } from "./register-form";

export const metadata: Metadata = { title: "Create account" };

export default function RegisterPage() {
  return (
    <AuthShell>
      <p className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-electric">
        Get your team in sync
      </p>
      <h1 className="display mt-3 text-4xl text-slate-900 sm:text-5xl">
        Create your account.
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-slate-500">
        New accounts start as team members. An admin can change your role.
      </p>

      <div className="mt-6">
        <RegisterForm />
      </div>

      <p className="mt-6 text-center text-sm text-slate-500">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-semibold text-electric underline-offset-4 hover:text-slate-900 hover:underline"
        >
          Sign in
        </Link>
      </p>
    </AuthShell>
  );
}
