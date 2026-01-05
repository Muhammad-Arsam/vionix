import apiClient from "./apiClient";
import type { CreateAdResponse, AdStatusResponse } from "./types";

export const adsApi = {
  createAd: (prompt: string, image: File) => {
    const formData = new FormData();
    formData.append("prompt", prompt);
    formData.append("image", image);

    return apiClient.post<CreateAdResponse>(
      "/ads/create",
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );
  },

  getAdStatus: (jobId: string) =>
    apiClient.get<AdStatusResponse>(`/ads/${jobId}`),
};
