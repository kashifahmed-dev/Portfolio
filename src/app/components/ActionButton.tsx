"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary";
type Surface = "light" | "dark";

export interface ActionButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: Variant;
  surface?: Surface;
  icon?: ReactNode;
  ariaLabel: string;
  external?: boolean;
  className?: string;
}

export default function ActionButton({
  children,
  href,
  onClick,
  variant = "primary",
  surface = "light",
  icon,
  ariaLabel,
  external,
  className,
}: ActionButtonProps) {
  const isPrimary = variant === "primary";
  const isDark = surface === "dark";

  const classes = cn(
    "group inline-flex min-h-[44px] items-center justify-center gap-2.5 rounded-[2px] px-5 py-2.5",
    "text-[14px] font-medium tracking-[-0.01em] select-none cursor-pointer",
    "transition-[background-color,border-color,color] duration-200 ease-out",
    !isDark && isPrimary &&
      "bg-[#0A0A0A] text-[#F4F3EF] border border-[#0A0A0A] hover:bg-[#222220] hover:border-[#222220]",
    !isDark && !isPrimary &&
      "bg-transparent text-[#0A0A0A] border border-[#0A0A0A]/25 hover:bg-[#0A0A0A]/[0.05] hover:border-[#0A0A0A]",
    isDark && isPrimary &&
      "bg-[#F4F3EF] text-[#0A0A0A] border border-[#F4F3EF] hover:bg-white hover:border-white",
    isDark && !isPrimary &&
      "bg-transparent text-[#F4F3EF] border border-[#F4F3EF]/25 hover:bg-[#F4F3EF]/[0.08] hover:border-[#F4F3EF]",
    className,
  );

  const content = (
    <>
      <span className="whitespace-nowrap">{children}</span>
      {icon && (
        <span
          aria-hidden="true"
          className="inline-flex shrink-0 items-center transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        >
          {icon}
        </span>
      )}
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        onClick={onClick}
        aria-label={ariaLabel}
        {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
        className={classes}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      className={classes}
    >
      {content}
    </button>
  );
}
