export interface SignupRequest {
  name: string;
  email: string;
  password: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface AuthResponse {
  success?: boolean;
  message?: string;
  token?: string;
  user?: {
    id?: string;
    name?: string;
    email?: string;
  };
}

export interface ProfileResponse {
  user: {
    id: string;
    name: string;
    email: string;
    credits: number;
    createdAt: string;
  };
}

export interface AddCreditsResponse {
  credits: number;
}

// Ads
export interface CreateAdResponse {
  jobId: string;
  status: "queued" | "processing" | "completed" | "failed";
  creditsRemaining: number;
}

export interface AdStatusResponse {
  jobId: string;
  prompt: string;
  status: "queued" | "processing" | "completed" | "failed";
  videoUrl: string | null;
  error: string | null;
  creditCost: number;
  createdAt: string;
  updatedAt: string;
}

export interface AdItem {
  jobId: string;
  prompt: string;
  status: "queued" | "processing" | "completed" | "failed";
  videoUrl: string | null;
  error: string | null;
  creditCost: number;
  createdAt: string;
  updatedAt: string;
}

export interface GetAdsResponse {
  ads: AdItem[];
  total: number;
}
