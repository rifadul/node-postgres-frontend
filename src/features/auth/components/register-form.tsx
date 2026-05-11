"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Form } from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { FormTextField } from "@/components/forms/form-text-field";
import { applyApiFieldErrors } from "@/lib/api/rhf";
import { RegisterSchema, type RegisterInput } from "../schemas/auth.schemas";
import { useRegister } from "../hooks/use-register";

export function RegisterForm() {
  const form = useForm<RegisterInput>({
    resolver: zodResolver(RegisterSchema),
    defaultValues: { name: "", email: "", password: "" },
    mode: "onTouched",
  });

  const { mutate, isPending } = useRegister();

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
          name="name"
          label="Name"
          autoComplete="name"
          placeholder="Jane Doe"
        />
        <FormTextField
          control={form.control}
          name="email"
          label="Email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
        />
        <FormTextField
          control={form.control}
          name="password"
          label="Password"
          type="password"
          autoComplete="new-password"
          placeholder="At least 6 characters"
        />
        <Button type="submit" disabled={isPending} className="w-full">
          {isPending ? "Creating account…" : "Create account"}
        </Button>
      </form>
    </Form>
  );
}
