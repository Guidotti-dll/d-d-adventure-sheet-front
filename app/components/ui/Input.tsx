"use client";

import { forwardRef, type InputHTMLAttributes, type ReactNode } from "react";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: string;
  trailing?: ReactNode;
};

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { label, error, trailing, id, name, className = "", ...props },
  ref,
) {
  const inputId = id ?? name;

  console.log(props);
  console.log(trailing);

  return (
    <div className="flex flex-col gap-2">
      <label
        htmlFor={inputId}
        className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-200"
      >
        {label}
      </label>
      <div className="relative">
        <input
          id={inputId}
          name={name}
          ref={ref}
          className={`h-12 w-full rounded-xl bg-[#243445] px-4 text-sm text-white outline-none placeholder:text-slate-500 focus:ring-2 focus:ring-[#f05a4a]/70 ${
            trailing ? "pr-12" : ""
          } ${error ? "ring-2 ring-red-400" : ""} ${className}`}
          {...props}
        />
        {trailing ? (
          <div className="absolute inset-y-0 right-0 flex items-center pr-3">
            {trailing}
          </div>
        ) : null}
      </div>
      {error ? <p className="text-xs text-red-400">{error}</p> : null}
    </div>
  );
});
