// src/types/user.ts
import { MockBarber } from '../data/mockBarbers';

export type UserProfile = MockBarber;

export interface UserContextType {
  userProfile: UserProfile | null;
  loading: boolean;
  updateProfile: (updates: Partial<UserProfile>) => Promise<void>;
  refreshProfile: () => Promise<void>;
}
