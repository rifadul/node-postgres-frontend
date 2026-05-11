"use client";

import { useState } from "react";
import type { User } from "@/types/user";
import { UsersTable } from "./users-table";
import { DeleteUserDialog } from "./delete-user-dialog";

export function UsersPageShell() {
  const [pendingDelete, setPendingDelete] = useState<User | null>(null);

  return (
    <>
      <UsersTable onDelete={setPendingDelete} />
      <DeleteUserDialog
        user={pendingDelete}
        onOpenChange={(open) => {
          if (!open) setPendingDelete(null);
        }}
      />
    </>
  );
}
