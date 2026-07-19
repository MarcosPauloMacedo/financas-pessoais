import api from './api';
import type { User, UserPayload } from '@/interfaces/user';

export const getUsers = async (): Promise<User[]> => {
  const { data } = await api.get('/users');
  return data;
};

export const getUserById = async (id: string): Promise<User> => {
  const { data } = await api.get(`/users/${id}`);
  return data;
};

export const createUser = async (payload: UserPayload): Promise<User> => {
  const { data } = await api.post('/users', payload);
  return data;
};
