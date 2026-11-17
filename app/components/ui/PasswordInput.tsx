"use client";

import { forwardRef, useState, type InputHTMLAttributes } from "react";
import { Input } from "@/components/ui/Input";
import { EyeIcon, EyeOffIcon } from "@/components/icons";

type PasswordInputProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "type"
> & {
  label: string;
  error?: string;
};

export const PasswordInput = forwardRef<HTMLInputElement, PasswordInputProps>(
  function PasswordInput(props, ref) {
    const [visible, setVisible] = useState(false);

    return (
      <Input
        {...props}
        ref={ref}
        type={visible ? "text" : "password"}
        trailing={
          <>
            <button
              type="button"
              onClick={() => {
                setVisible((current) => !current);
              }}
              className="text-slate-400 transition hover:text-white"
              aria-label={visible ? "Ocultar senha" : "Mostrar senha"}
            >
              {visible ? <EyeOffIcon /> : <EyeIcon />}
            </button>
          </>
        }
      />
    );
  },
);

