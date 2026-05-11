"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface NavLinkProps extends Omit<ComponentProps<typeof Link>, "children"> {
  icon?: ReactNode;
  children: ReactNode;
  exact?: boolean;
}

export function NavLink({ href, icon, children, exact = false, className, ...props }: NavLinkProps) {
  const pathname = usePathname();
  const hrefStr = typeof href === "string" ? href : href.pathname ?? "";
  const isActive = exact ? pathname === hrefStr : pathname === hrefStr || pathname.startsWith(`${hrefStr}/`);

  return (
    <Link
      href={href}
      aria-current={isActive ? "page" : undefined}
      className={cn(
        "flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors",
        isActive
          ? "bg-accent text-accent-foreground"
          : "text-muted-foreground hover:bg-accent/50 hover:text-foreground",
        className,
      )}
      {...props}
    >
      {icon}
      <span>{children}</span>
    </Link>
  );
}
