import apiClient from "./apiClient";
import type { SignupRequest, LoginRequest, AuthResponse } from "./types";

export const authApi = {
  signup: (payload: SignupRequest) =>
    apiClient.post<AuthResponse>("/auth/signup", payload),

  login: (payload: LoginRequest) =>
    apiClient.post<AuthResponse>("/auth/login", payload),

  logout: () =>
    apiClient.post<AuthResponse>("/auth/logout"),
};
