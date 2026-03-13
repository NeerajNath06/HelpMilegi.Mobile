import { create } from 'zustand';
import { UserRole } from '../types/models';

type AuthState = {
  isReady: boolean;
  token?: string;
  role?: UserRole;
  phoneNumber?: string;
  pendingRole?: UserRole;
  setReady: () => void;
  startLogin: (phoneNumber: string, role: UserRole) => void;
  completeLogin: (token: string, role: UserRole) => void;
  logout: () => void;
};

export const useAuthStore = create<AuthState>((set, get) => ({
  isReady: false,
  token: undefined,
  role: undefined,
  phoneNumber: undefined,
  pendingRole: undefined,
  setReady: () => set({ isReady: true }),
  startLogin: (phoneNumber, role) => set({ phoneNumber, pendingRole: role }),
  completeLogin: (token, role) => set({ token, role, pendingRole: undefined, isReady: true }),
  logout: () => set({ token: undefined, role: undefined, phoneNumber: undefined, pendingRole: undefined, isReady: true }),
}));
