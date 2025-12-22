import apiClient from "./apiClient";
import type { ProfileResponse } from "./types";

export const profileApi = {
  getProfile: () => apiClient.get<ProfileResponse>("/profile"),
};
