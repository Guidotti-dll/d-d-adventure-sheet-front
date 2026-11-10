"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { PasswordInput } from "@/components/ui/PasswordInput";
import { FormAlert } from "@/components/auth/FormAlert";
import { getApiErrorMessage } from "@/lib/api/apiError";
import { zodResolver } from "@/lib/forms/zodResolver";
import { signUpSchema, type SignUpFormValues } from "@/lib/validation/auth";
import { userService } from "@/services/userService";

export function SignUpForm() {
  const router = useRouter();
  const [submitError, setSubmitError] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignUpFormValues>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  async function onSubmit(values: SignUpFormValues) {
    setSubmitError("");

    try {
      await userService.register({
        name: values.name,
        email: values.email,
        password: values.password,
      });
      router.push("/auth/signin");
    } catch (error) {
      setSubmitError(
        getApiErrorMessage(
          error,
          "Não foi possível criar a conta. Tente novamente.",
        ),
      );
    }
  }

  return (
    <form className="space-y-5" onSubmit={handleSubmit(onSubmit)} noValidate>
      <h2 className="text-[32px] font-semibold tracking-tight">Cadastro</h2>
      <FormAlert message={submitError} />
      <Input
        label="Nome"
        autoComplete="name"
        error={errors.name?.message}
        {...register("name")}
      />
      <Input
        label="E-mail"
        type="email"
        autoComplete="email"
        error={errors.email?.message}
        {...register("email")}
      />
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
      <Button loading={isSubmitting} className="mt-2">
        Cadastrar
      </Button>
    </form>
  );
}
