import axios from "axios";
import type { ApiErrorBody } from "@/types/auth";

const errorMessages: Record<string, string> = {
  invalidCredentials: "E-mail ou senha inválidos.",
  userInactive: "Este usuário está inativo.",
  loginFailed: "Não foi possível entrar. Tente novamente.",
  emailAlreadyInUse: "Este e-mail já está em uso.",
  userCreationFailed: "Não foi possível criar a conta. Tente novamente.",
  passwordRecoveryRequestFailed:
    "Não foi possível enviar o link de recuperação.",
  passwordResetFailed: "Não foi possível redefinir a senha.",
  invalidRecoveryToken: "O link de recuperação é inválido.",
  recoveryTokenExpired: "O link de recuperação expirou.",
  recoveryTokenAlreadyUsed: "Este link de recuperação já foi utilizado.",
};

export function getApiErrorMessage(
  error: unknown,
  fallback = "Algo deu errado. Tente novamente.",
) {
  if (!axios.isAxiosError<ApiErrorBody>(error)) {
    return fallback;
  }

  const shortMessage = error.response?.data?.error?.shortMessage;
  if (shortMessage && errorMessages[shortMessage]) {
    return errorMessages[shortMessage];
  }

  return (
    error.response?.data?.error?.message ??
    error.response?.data?.message ??
    fallback
  );
}
