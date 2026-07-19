export interface User {
  id: string;
  name: string;
  email: string;
  password?: string;
  role?: UserRole;
  status?: UserStatus;
  createdAt: string;
  updatedAt: string;
}

export interface UserPayload {
  name: string;
  email: string;
  password: string;
}

import type { UserRole, UserStatus } from '@/types/user';
