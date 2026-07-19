import { useMutation, useQueryClient } from '@tanstack/react-query';
import { login } from '@/services/authService';
import { useAuth } from '@/hooks/useAuth';
import { buildAuthState } from '@/lib/authStorage';
import type { AuthTokens, LoginPayload } from '@/interfaces/auth';

export function useLogin() {
  const queryClient = useQueryClient();
  const { setAuthState } = useAuth();

  return useMutation<AuthTokens, Error, LoginPayload>({
    mutationFn: (payload) => login(payload),
    onSuccess: (tokens) => {
      const authState = buildAuthState(tokens);
      setAuthState(authState);
      queryClient.invalidateQueries({ queryKey: ['auth'] });
    },
  });
}
