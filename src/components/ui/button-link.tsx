import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonLinkProps = ComponentPropsWithoutRef<typeof Link> & {
  children: ReactNode;
  variant?: "primary" | "secondary" | "outline";
};

export function ButtonLink({
  children,
  className,
  variant = "primary",
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      className={cn(
        "inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-5 py-2.5 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-offset-2",
        variant === "primary" &&
          "bg-orange-600 text-white shadow-sm hover:bg-orange-700 focus:ring-orange-500",
        variant === "secondary" &&
          "bg-slate-950 text-white hover:bg-slate-800 focus:ring-slate-800",
        variant === "outline" &&
          "border border-slate-300 bg-white text-slate-950 hover:border-orange-500 hover:text-orange-700 focus:ring-orange-500",
        className
      )}
      {...props}
    >
      {children}
    </Link>
  );
}
