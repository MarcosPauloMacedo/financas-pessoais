export interface LoginPayload {
  email: string;
  password: string;
}

export interface AuthTokens {
  access_token: string;
  refresh_token: string;
}

export interface AuthUser {
  id: string;
  email?: string;
  name?: string;
  role?: string;
  exp?: number;
}

export interface AuthState {
  accessToken: string;
  refreshToken: string;
  user: AuthUser;
  expiresAt: number | null;
}
