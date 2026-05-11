"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { ROUTES } from "@/constants/routes";
import { useCurrentUser } from "@/features/auth";

export default function ProfileRedirectPage() {
  const user = useCurrentUser();
  const router = useRouter();

  useEffect(() => {
    if (user) router.replace(ROUTES.USER_EDIT(user.id));
  }, [user, router]);

  return null;
}
