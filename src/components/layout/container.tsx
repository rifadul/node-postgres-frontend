import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type ContainerProps = HTMLAttributes<HTMLDivElement> & {
  size?: "sm" | "md" | "lg" | "xl" | "full";
};

const SIZE_CLASS: Record<NonNullable<ContainerProps["size"]>, string> = {
  sm: "max-w-3xl",
  md: "max-w-5xl",
  lg: "max-w-6xl",
  xl: "max-w-7xl",
  full: "max-w-none",
};

export function Container({ className, size = "xl", ...rest }: ContainerProps) {
  return (
    <div
      {...rest}
      className={cn("mx-auto w-full px-4 sm:px-6 lg:px-8", SIZE_CLASS[size], className)}
    />
  );
}
