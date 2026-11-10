import { httpClient } from "@/lib/api/httpClient";
import type {
  ForgotPasswordPayload,
  LoginPayload,
  LoginResponse,
  ResetPasswordPayload,
} from "@/types/auth";

export const authService = {
  login(payload: LoginPayload) {
    return httpClient.post<LoginResponse>("/auth/login", payload);
  },

  requestPasswordRecovery(payload: ForgotPasswordPayload) {
    return httpClient.post<boolean>("/auth/forgot-password", payload);
  },

  resetPassword(payload: ResetPasswordPayload) {
    return httpClient.post<boolean>("/auth/reset-password", payload);
  },
};
