"use client";

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Form } from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { FormTextField } from "@/components/forms/form-text-field";
import { applyApiFieldErrors } from "@/lib/api/rhf";
import { ResetPasswordSchema, type ResetPasswordInput } from "../schemas/auth.schemas";
import { useResetPassword } from "../hooks/use-reset-password";

export function ResetPasswordForm() {
  const search = useSearchParams();
  const form = useForm<ResetPasswordInput>({
    resolver: zodResolver(ResetPasswordSchema),
    defaultValues: { token: "", newPassword: "", confirmPassword: "" },
    mode: "onTouched",
  });

  useEffect(() => {
    const token = search.get("token");
    if (token) form.setValue("token", token, { shouldValidate: false });
  }, [search, form]);

  const { mutate, isPending } = useResetPassword();

  const onSubmit = form.handleSubmit((values) => {
    mutate(values, {
      onError: (err) => applyApiFieldErrors(err, form.setError),
    });
  });

  return (
    <Form {...form}>
      <form onSubmit={onSubmit} className="space-y-4" noValidate>
        <FormTextField
          control={form.control}
          name="token"
          label="Reset token"
          description="Paste the token from your reset email if not pre-filled."
        />
        <FormTextField
          control={form.control}
          name="newPassword"
          label="New password"
          type="password"
          autoComplete="new-password"
        />
        <FormTextField
          control={form.control}
          name="confirmPassword"
          label="Confirm new password"
          type="password"
          autoComplete="new-password"
        />
        <Button type="submit" disabled={isPending} className="w-full">
          {isPending ? "Resetting…" : "Reset password"}
        </Button>
      </form>
    </Form>
  );
}
