"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Checkbox } from "@/components/ui/Checkbox";
import { Input } from "@/components/ui/Input";
import { PasswordInput } from "@/components/ui/PasswordInput";
import { TextLink } from "@/components/ui/TextLink";
import { FormAlert } from "@/components/auth/FormAlert";
import { getApiErrorMessage } from "@/lib/api/apiError";
import {
  clearRememberedEmail,
  getRememberedEmail,
  saveRememberedEmail,
} from "@/lib/auth/session";
import { authStore } from "@/lib/auth/authStore";
import { zodResolver } from "@/lib/forms/zodResolver";
import { loginSchema, type LoginFormValues } from "@/lib/validation/auth";
import { authService } from "@/services/authService";

export function SignInForm() {
  const router = useRouter();
  const [submitError, setSubmitError] = useState("");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
      rememberMe: false,
    },
  });

  useEffect(() => {
    const rememberedEmail = getRememberedEmail();
    if (rememberedEmail) {
      reset({
        email: rememberedEmail,
        password: "",
        rememberMe: true,
      });
    }
  }, [reset]);

  async function onSubmit(values: LoginFormValues) {
    setSubmitError("");

    try {
      const { data } = await authService.login({
        email: values.email,
        password: values.password,
      });

      authStore.setSession(data.token, data.user, values.rememberMe);

      if (values.rememberMe) {
        saveRememberedEmail(values.email);
      } else {
        clearRememberedEmail();
      }

      router.push("/dashboard/campaigns");
    } catch (error) {
      setSubmitError(
        getApiErrorMessage(error, "Não foi possível entrar. Tente novamente."),
      );
    }
  }

  return (
    <form className="space-y-5" onSubmit={handleSubmit(onSubmit)} noValidate>
      <h2 className="text-[32px] font-semibold tracking-tight">Entrar</h2>
      <FormAlert message={submitError} />
      <Input
        label="E-mail"
        type="email"
        autoComplete="email"
        error={errors.email?.message}
        {...register("email")}
      />
      <PasswordInput
        label="Senha"
        autoComplete="current-password"
        error={errors.password?.message}
        {...register("password")}
      />
      <div className="flex items-center justify-between pt-1">
        <Checkbox label="Lembrar de mim" {...register("rememberMe")} />
        <TextLink href="/auth/forgot-password" className="text-sm">
          Esqueci minha senha
        </TextLink>
      </div>
      <Button loading={isSubmitting} className="mt-2">
        Entrar
      </Button>
    </form>
  );
}
