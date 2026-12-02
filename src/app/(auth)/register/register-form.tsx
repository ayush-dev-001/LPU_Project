"use client";

import { useActionState } from "react";
import { register } from "@/app/actions/auth";
import { Field, FormMessage, Input } from "@/components/ui/form";
import { SubmitButton } from "@/components/ui/submit-button";
import { authSubmitButtonClass } from "../vault-card";

export function RegisterForm() {
  const [state, action] = useActionState(register, undefined);

  return (
    <form action={action} className="space-y-4" noValidate>
      <FormMessage error={state?.fieldErrors ? undefined : state?.error} />
      <Field label="Full name" htmlFor="name" errors={state?.fieldErrors?.name}>
        <Input
          id="name"
          name="name"
          autoComplete="name"
          required
          autoFocus
          className="focus:border-electric focus:ring-electric/20"
        />
      </Field>
      <Field label="Email" htmlFor="email" errors={state?.fieldErrors?.email}>
        <Input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          className="focus:border-electric focus:ring-electric/20"
        />
      </Field>
      <Field
        label="Password"
        htmlFor="password"
        errors={state?.fieldErrors?.password}
        hint="At least 8 characters, with a letter and a number."
      >
        <Input
          id="password"
          name="password"
          type="password"
          autoComplete="new-password"
          required
          className="focus:border-electric focus:ring-electric/20"
        />
      </Field>
      <SubmitButton className={authSubmitButtonClass} pendingText="Creating account…">
        Create account
      </SubmitButton>
    </form>
  );
}
