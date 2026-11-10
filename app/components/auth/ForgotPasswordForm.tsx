"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { FormAlert } from "@/components/auth/FormAlert";
import { getApiErrorMessage } from "@/lib/api/apiError";
import { zodResolver } from "@/lib/forms/zodResolver";
import {
  forgotPasswordSchema,
  type ForgotPasswordFormValues,
} from "@/lib/validation/auth";
import { authService } from "@/services/authService";

export function ForgotPasswordForm() {
  const [submitError, setSubmitError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordFormValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: "",
    },
  });

  async function onSubmit(values: ForgotPasswordFormValues) {
    setSubmitError("");
    setSuccessMessage("");

    try {
      await authService.requestPasswordRecovery({ email: values.email });
      setSuccessMessage(
        "Se este e-mail estiver cadastrado, enviaremos um link para redefinir sua senha.",
      );
    } catch (error) {
      setSubmitError(
        getApiErrorMessage(
          error,
          "Não foi possível enviar o link de recuperação.",
        ),
      );
    }
  }

  return (
    <form className="space-y-5" onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="space-y-3">
        <h2 className="text-[32px] font-semibold tracking-tight">
          Recuperar Senha
        </h2>
        <p className="text-sm leading-6 text-slate-300">
          Insira seu e-mail cadastrado abaixo e enviaremos um link com as
          instruções para redefinir sua senha.
        </p>
      </div>
      <FormAlert message={submitError} />
      <FormAlert message={successMessage} tone="success" />
      <Input
        label="E-mail de cadastro"
        type="email"
        autoComplete="email"
        error={errors.email?.message}
        {...register("email")}
      />
      <Button loading={isSubmitting} className="mt-2">
        Enviar Link de Recuperação
      </Button>
    </form>
  );
}
