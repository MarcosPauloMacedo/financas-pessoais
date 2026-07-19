"use client";

import type { AuthState, AuthUser } from "@/interfaces/auth";
import {
  buildAuthState,
  clearAuthState,
  getAuthState,
  saveAuthState,
} from "@/lib/authStorage";
import { refreshToken as refreshAuthToken } from "@/services/authService";
import type { ReactNode } from "react";
import * as React from "react";

interface AuthProviderProps {
  children: ReactNode;
}

interface AuthContextValue {
  authState: AuthState | null;
  user: AuthUser | null;
  accessToken: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  setAuthState: (auth: AuthState) => void;
  logout: () => void;
  refreshAuth: () => Promise<AuthState>;
}

const AuthContext = React.createContext<AuthContextValue | undefined>(
  undefined,
);

export function AuthProvider({ children }: AuthProviderProps) {
  const [authState, setAuthStateInternal] = React.useState<AuthState | null>(
    null,
  );

  React.useEffect(() => {
    const stored = getAuthState();
    if (stored) {
      setAuthStateInternal(stored);
    }
  }, []);

  const setAuthState = React.useCallback((auth: AuthState) => {
    saveAuthState(auth);
    setAuthStateInternal(auth);
  }, []);

  const logout = React.useCallback(() => {
    clearAuthState();
    setAuthStateInternal(null);
  }, []);

  const refreshAuth = React.useCallback(async () => {
    if (!authState?.refreshToken) {
      throw new Error("Refresh token não está disponível");
    }

    const tokens = await refreshAuthToken(authState.refreshToken);
    const nextAuth = buildAuthState(tokens);
    saveAuthState(nextAuth);
    setAuthStateInternal(nextAuth);

    return nextAuth;
  }, [authState]);

  const value = React.useMemo(
    () => ({
      authState,
      user: authState?.user ?? null,
      accessToken: authState?.accessToken ?? null,
      refreshToken: authState?.refreshToken ?? null,
      isAuthenticated: Boolean(authState),
      setAuthState,
      logout,
      refreshAuth,
    }),
    [authState, setAuthState, logout, refreshAuth],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuthContext() {
  const context = React.useContext(AuthContext);

  if (!context) {
    throw new Error("useAuthContext deve ser usado dentro de AuthProvider");
  }

  return context;
}
