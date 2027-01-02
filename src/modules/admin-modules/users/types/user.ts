export type UserStatus =
  | "active"
  | "inactive"
  | "pending_password"
  | "suspended"
  | "pending_deletion"
  | "deleted";

export type UserLoginMethod = "phone_password" | "google" | "apple";

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  loginMethod: UserLoginMethod;
  status: UserStatus;
  createdAt: string;
  lastLogin: string;
  avatarInitial: string;
  userRef?: string;
  statusLabel?: string;
  statusDescription?: string;
  loginMethodLabel?: string;
  canBlock?: boolean;
  isBlocked?: boolean;
}

export interface UsersStats {
  totalUsers: number;
  activeUsers: number;
  suspendedUsers: number;
  pendingDeletionUsers: number | null;
}
