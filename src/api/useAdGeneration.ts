import { useState, useCallback } from "react";
import { adsApi } from "./adsApi";
import type { AdStatusResponse } from "./types";

export const useAdGeneration = (jobId?: string) => {
  const [ad, setAd] = useState<AdStatusResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const createAd = async (prompt: string, image: File) => {
    try {
      setLoading(true);
      setError(null);

      const res = await adsApi.createAd(prompt, image);
      return {
        jobId: res.data.jobId,
        creditsRemaining: res.data.creditsRemaining,
      };
    } catch {
      setError("Failed to create ad");
      throw new Error("Create ad failed");
    } finally {
      setLoading(false);
    }
  };

  const fetchStatus = useCallback(async () => {
    if (!jobId) return;

    try {
      const res = await adsApi.getAdStatus(jobId);
      setAd(res.data);
    } catch {
      setError("Failed to fetch ad status");
    }
  }, [jobId]);

  return {
    createAd,
    fetchStatus,
    ad,
    loading,
    error,
  };
};
