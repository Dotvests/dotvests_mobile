import apiClient from '../client';

export interface LoginPayload {
  email: string;
  password: string;
}

export interface SignupPayload {
  full_name: string;
  email: string;
  phone: string;
  password: string;
}

export interface DotvestUser {
  id: number;
  full_name: string;
  email: string;
  kyc_status?: string;
  phone?: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  token: string;
  user: DotvestUser;
}

export const authService = {
  login: async (credentials: LoginPayload) => {
    const response = await apiClient.post<AuthResponse>(
      '/api/auth/login',
      credentials
    );
    return response.data;
  },

  signup: async (credentials: SignupPayload) => {
    const response = await apiClient.post<AuthResponse>(
      '/api/auth/register',
      credentials
    );
    return response.data;
  },

  getCurrentUser: async () => {
    const response = await apiClient.get<{ success: boolean; user: DotvestUser }>(
      '/api/auth/me'
    );
    return response.data;
  },

  refreshToken: async (refresh_token: string) => {
    const response = await apiClient.post<AuthResponse>(
      '/api/auth/refresh',
      { refresh_token }
    );
    return response.data;
  },
};
