import axios from 'axios';
import createAuthRefreshInterceptor from 'axios-auth-refresh';
import { refreshToken as refreshAuthToken } from '@/services/authService';
import {
  buildAuthState,
  clearAuthState,
  getAccessToken,
  getRefreshToken,
  saveAuthState,
} from '@/lib/authStorage';

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_BACKEND_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = getAccessToken();

  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

createAuthRefreshInterceptor(api, async (failedRequest) => {
  const refreshToken = getRefreshToken();

  if (!refreshToken) {
    clearAuthState();
    return Promise.reject(failedRequest);
  }

  try {
    const tokens = await refreshAuthToken(refreshToken)
    const authState = buildAuthState(tokens)
    saveAuthState(authState)

    if (failedRequest.config.headers) {
      failedRequest.config.headers.Authorization = `Bearer ${authState.accessToken}`
    }

    return Promise.resolve(failedRequest.config)
  } catch (refreshError) {
    clearAuthState()
    return Promise.reject(refreshError)
  }
})

export default api;
