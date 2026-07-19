import api from './api';
import type { Account, AccountPayload } from '@/interfaces/account';

export const getAccounts = async (userId: string): Promise<Account[]> => {
  const { data } = await api.get(`/account/user/${userId}`);
  return data;
};

export const createAccount = async (payload: AccountPayload): Promise<Account> => {
  const { data } = await api.post('/account', payload);
  return data;
};
