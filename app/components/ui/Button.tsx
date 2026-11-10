"use client";

import type { ButtonHTMLAttributes } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  loading?: boolean;
};

export function Button({
  loading = false,
  children,
  disabled,
  className = "",
  type = "submit",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={`h-12 w-full rounded-xl bg-[#f05a4a] text-base font-semibold text-white transition hover:bg-[#e14e3f] disabled:cursor-not-allowed disabled:opacity-60 ${className}`}
      {...props}
    >
      {loading ? "Aguarde..." : children}
    </button>
  );
}
