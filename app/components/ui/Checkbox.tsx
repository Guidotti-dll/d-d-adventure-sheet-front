"use client";

import { forwardRef, type InputHTMLAttributes } from "react";

type CheckboxProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type"> & {
  label: string;
};

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  function Checkbox({ label, id, name, className = "", ...props }, ref) {
    const inputId = id ?? name;

    return (
      <label
        htmlFor={inputId}
        className={`flex cursor-pointer items-center gap-2 text-sm text-slate-200 ${className}`}
      >
        <input
          id={inputId}
          name={name}
          ref={ref}
          type="checkbox"
          className="h-4 w-4 appearance-none rounded-[3px] border border-slate-400 bg-transparent checked:border-[#2ecc71] checked:bg-[#2ecc71] checked:bg-[length:12px_12px] checked:bg-center checked:bg-no-repeat"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath fill='none' stroke='white' stroke-width='2.4' d='M3 8.2 6.4 11.5 13 4.5'/%3E%3C/svg%3E\")",
          }}
          {...props}
        />
        {label}
      </label>
    );
  },
);
