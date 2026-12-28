export type AuthScope = "admin" | "vendor";

export interface AuthUser {
  name: string;
  avatar: string | null;
  email: string;
  phone: string | null;
  scope: AuthScope;
}

export interface AuthSession {
  user: AuthUser;
  role: string;
  permissions: string[];
}
