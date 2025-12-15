export interface SignupRequest {
  name: string;
  email: string;
  password: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

// Example response types — adapt to your backend response shape
export interface AuthResponse {
  success?: boolean;
  message?: string;
  token?: string; // if backend returns JWT
  user?: {
    id?: string;
    name?: string;
    email?: string;
  };
}
