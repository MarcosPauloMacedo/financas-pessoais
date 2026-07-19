export interface Account {
  id: string;
  name: string;
  balance: number;
  userId: string;
  createdAt: string;
  updatedAt: string;
}

export interface AccountPayload {
  name: string;
  balance: number;
  userId: string;
}
