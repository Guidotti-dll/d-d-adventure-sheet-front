import { httpClient } from "@/lib/api/httpClient";
import type { SignUpPayload, SignUpResponse } from "@/types/auth";

export const userService = {
  register(payload: SignUpPayload) {
    return httpClient.post<SignUpResponse>("/users", payload);
  },
};
