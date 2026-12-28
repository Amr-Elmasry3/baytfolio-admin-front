import { create } from "zustand";

import type { AuthSession } from "@/shared/types/auth.types";
import {
  clearSessionCookie,
  readSessionCookie,
  writeSessionCookie,
} from "@/shared/utils/session-cookie";

type AuthState = {
  session: AuthSession | null;
  setSession: (session: AuthSession) => void;
  clearSession: () => void;
};

// Hydrated synchronously from the session cookie so route guards and
// the header see the session on first render after a refresh.
export const useAuthStore = create<AuthState>((set) => ({
  session: readSessionCookie(),
  setSession: (session) => {
    // Persist BEFORE updating state/navigation so a refresh right
    // after login can never lose the session.
    writeSessionCookie(session);
    set({ session });
  },
  clearSession: () => {
    clearSessionCookie();
    set({ session: null });
  },
}));
