"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Form } from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { FormTextField } from "@/components/forms/form-text-field";
import { applyApiFieldErrors } from "@/lib/api/rhf";
import { ROUTES } from "@/constants/routes";
import { useUser } from "../hooks/use-user";
import { useUpdateUser } from "../hooks/use-update-user";
import { UserUpdateSchema, type UserUpdateInput } from "../schemas/users.schemas";

interface UserEditFormProps {
  userId: number;
  onSuccess?: () => void;
}

export function UserEditForm({ userId, onSuccess }: UserEditFormProps) {
  const router = useRouter();
  const { data: user, isLoading } = useUser(userId);
  const update = useUpdateUser(userId);

  const form = useForm<UserUpdateInput>({
    resolver: zodResolver(UserUpdateSchema),
    defaultValues: { name: "", email: "" },
    mode: "onTouched",
  });

  useEffect(() => {
    if (user) form.reset({ name: user.name, email: user.email });
  }, [user, form]);

  const onSubmit = form.handleSubmit((values) => {
    update.mutate(values, {
      onError: (err) => applyApiFieldErrors(err, form.setError),
      onSuccess: () => {
        if (onSuccess) onSuccess();
        else router.push(ROUTES.USER_DETAIL(userId));
      },
    });
  });

  return (
    <Form {...form}>
      <form onSubmit={onSubmit} className="space-y-4" noValidate>
        <FormTextField
          control={form.control}
          name="name"
          label="Name"
          disabled={isLoading || update.isPending}
        />
        <FormTextField
          control={form.control}
          name="email"
          label="Email"
          type="email"
          disabled={isLoading || update.isPending}
        />
        <div className="flex justify-end gap-2">
          <Button
            type="button"
            variant="outline"
            onClick={() => router.back()}
            disabled={update.isPending}
          >
            Cancel
          </Button>
          <Button type="submit" disabled={isLoading || update.isPending}>
            {update.isPending ? "Saving…" : "Save changes"}
          </Button>
        </div>
      </form>
    </Form>
  );
}
