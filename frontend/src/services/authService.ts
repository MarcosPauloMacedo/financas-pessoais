import api from './api';
import type { AuthTokens, LoginPayload } from '@/interfaces/auth';

export const login = async (payload: LoginPayload): Promise<AuthTokens> => {
  const { data } = await api.post('/auth/login', payload);
  return data;
};

export const refreshToken = async (refreshToken: string): Promise<AuthTokens> => {
  const { data } = await api.post('/auth/refresh', { refreshToken });
  return data;
};
