/**
 * Auth provider component.
 */

import { useState, useEffect, useCallback, type ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import { authApi } from "../api";
import type { AuthState, LoginCredentials } from "../types";
import { AuthContext } from "./AuthContext";

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [state, setState] = useState<AuthState>({
    user: null,
    isAuthenticated: false,
    isLoading: true,
  });
  const navigate = useNavigate();

  // Check for existing auth on mount
  useEffect(() => {
    const initAuth = async () => {
      const accessToken = localStorage.getItem("access_token");
      if (accessToken) {
        try {
          const user = await authApi.getCurrentUser();
          setState({
            user,
            isAuthenticated: true,
            isLoading: false,
          });
        } catch {
          // Token invalid, clear storage
          localStorage.removeItem("access_token");
          localStorage.removeItem("refresh_token");
          setState({
            user: null,
            isAuthenticated: false,
            isLoading: false,
          });
        }
      } else {
        setState({
          user: null,
          isAuthenticated: false,
          isLoading: false,
        });
      }
    };

    initAuth();
  }, []);

  const login = useCallback(
    async (credentials: LoginCredentials) => {
      const tokens = await authApi.login(credentials);
      localStorage.setItem("access_token", tokens.access);
      localStorage.setItem("refresh_token", tokens.refresh);

      const user = await authApi.getCurrentUser();
      setState({
        user,
        isAuthenticated: true,
        isLoading: false,
      });

      toast.success("Welcome back!");
      navigate("/");
    },
    [navigate],
  );

  const logout = useCallback(async () => {
    const refreshToken = localStorage.getItem("refresh_token");
    if (refreshToken) {
      try {
        await authApi.logout(refreshToken);
      } catch {
        // Ignore logout errors
      }
    }

    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    setState({
      user: null,
      isAuthenticated: false,
      isLoading: false,
    });

    toast.success("Logged out successfully");
    navigate("/login");
  }, [navigate]);

  const refreshUser = useCallback(async () => {
    try {
      const user = await authApi.getCurrentUser();
      setState((prev) => ({ ...prev, user }));
    } catch {
      // Ignore errors
    }
  }, []);

  return (
    <AuthContext.Provider value={{ ...state, login, logout, refreshUser }}>
      {children}
    </AuthContext.Provider>
  );
}
