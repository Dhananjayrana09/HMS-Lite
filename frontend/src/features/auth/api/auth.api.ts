/**
 * Auth API functions - pure HTTP, no React.
 */

import { apiClient } from "@/services/api";
import type {
  AuthTokens,
  AuthUser,
  LoginCredentials,
  RegisterData,
} from "../types";

export const authApi = {
  /**
   * Login with email and password.
   */
  login: async (credentials: LoginCredentials): Promise<AuthTokens> => {
    const { data } = await apiClient.post<AuthTokens>(
      "/auth/login/",
      credentials,
    );
    return data;
  },

  /**
   * Logout and blacklist refresh token.
   */
  logout: async (refreshToken: string): Promise<void> => {
    await apiClient.post("/auth/logout/", { refresh: refreshToken });
  },

  /**
   * Get current authenticated user.
   */
  getCurrentUser: async (): Promise<AuthUser> => {
    const { data } = await apiClient.get<AuthUser>("/auth/me/");
    return data;
  },

  /**
   * Register a new user.
   */
  register: async (
    userData: RegisterData,
  ): Promise<{ user: AuthUser; tokens: AuthTokens }> => {
    const { data } = await apiClient.post<{
      user: AuthUser;
      tokens: AuthTokens;
    }>("/auth/register/", userData);
    return data;
  },

  /**
   * Refresh access token.
   */
  refreshToken: async (refreshToken: string): Promise<{ access: string }> => {
    const { data } = await apiClient.post<{ access: string }>(
      "/auth/refresh/",
      {
        refresh: refreshToken,
      },
    );
    return data;
  },
};
