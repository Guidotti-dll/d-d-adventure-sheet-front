"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { PasswordInput } from "@/components/ui/PasswordInput";
import { FormAlert } from "@/components/auth/FormAlert";
import { getApiErrorMessage } from "@/lib/api/apiError";
import { zodResolver } from "@/lib/forms/zodResolver";
import {
  resetPasswordSchema,
  type ResetPasswordFormValues,
} from "@/lib/validation/auth";
import { authService } from "@/services/authService";

export function ResetPasswordForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get("token") ?? "";
  const [submitError, setSubmitError] = useState(
    token ? "" : "O link de recuperação é inválido ou está incompleto.",
  );
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ResetPasswordFormValues>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
  });

  async function onSubmit(values: ResetPasswordFormValues) {
    if (!token) {
      setSubmitError("O link de recuperação é inválido ou está incompleto.");
      return;
    }

    setSubmitError("");

    try {
      await authService.resetPassword({
        token,
        password: values.password,
      });
      router.push("/auth/signin");
    } catch (error) {
      setSubmitError(
        getApiErrorMessage(error, "Não foi possível redefinir a senha."),
      );
    }
  }

  return (
    <form className="space-y-5" onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="space-y-3">
        <h2 className="text-[32px] font-semibold tracking-tight">
          Redefinir senha
        </h2>
        <p className="text-sm leading-6 text-slate-300">
          Defina sua nova senha
        </p>
      </div>
      <FormAlert message={submitError} />
      <PasswordInput
        label="Senha"
        autoComplete="new-password"
        error={errors.password?.message}
        {...register("password")}
      />
      <PasswordInput
        label="Confirme a senha"
        autoComplete="new-password"
        error={errors.confirmPassword?.message}
        {...register("confirmPassword")}
      />
      <Button loading={isSubmitting} disabled={!token} className="mt-2">
        Redefinir
      </Button>
    </form>
  );
}
