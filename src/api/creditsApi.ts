import apiClient from "./apiClient";
import type { AddCreditsResponse } from "./types";

export const creditsApi = {
  addCredits: (amount: number) =>
    apiClient.post<AddCreditsResponse>("/credits/add", { amount }),
};
