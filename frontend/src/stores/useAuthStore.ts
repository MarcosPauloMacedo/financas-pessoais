import type { AuthState } from "@/interfaces/auth";
import {
  buildAuthState,
  clearAuthState,
  getAuthState,
  saveAuthState,
} from "@/lib/authStorage";
import { refreshToken as refreshAuthToken } from "@/services/authService";
import { create } from "zustand";

interface AuthStore {
  authState: AuthState | null;
  isInitialized: boolean;
  setAuthState: (auth: AuthState) => void;
  logout: () => void;
  refreshAuth: () => Promise<AuthState>;
  initialize: () => void;
}

export const useAuthStore = create<AuthStore>((set, get) => ({
  authState: null,
  isInitialized: false,
  setAuthState: (auth) => {
    saveAuthState(auth);
    set({ authState: auth });
  },
  logout: () => {
    clearAuthState();
    set({ authState: null });
  },
  refreshAuth: async () => {
    const state = get().authState;
    if (!state?.refreshToken) {
      throw new Error("Refresh token não está disponível");
    }

    const tokens = await refreshAuthToken(state.refreshToken);
    const nextAuth = buildAuthState(tokens);
    saveAuthState(nextAuth);
    set({ authState: nextAuth });
    return nextAuth;
  },
  initialize: () => {
    if (typeof window === "undefined") {
      return;
    }

    const auth = getAuthState();
    if (auth) {
      set({ authState: auth });
    }

    set({ isInitialized: true });
  },
}));
