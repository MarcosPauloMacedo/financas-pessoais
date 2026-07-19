import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getAccounts, createAccount } from '@/services/accountService';
import type { AccountPayload, Account } from '@/interfaces/account';

export function useAccounts(userId: string) {
  return useQuery<Account[]>({
    queryKey: ['accounts', userId],
    queryFn: () => getAccounts(userId),
    enabled: !!userId,
  });
}

export function useCreateAccount() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: AccountPayload) => createAccount(payload),
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({ queryKey: ['accounts', variables.userId] });
    },
  });
}
