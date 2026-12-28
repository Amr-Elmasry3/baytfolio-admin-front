import axios from "axios";

import { useAuthStore } from "@/shared/store/auth-store";

export const httpClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "/api",
  withCredentials: true,
  headers: {
    Accept: "application/json",
    "Accept-Language": "ar",
  },
});

const isAuthEntryRequest = (url: string | undefined): boolean =>
  !!url &&
  /\/auth\/(login|forgot-password|send-otp|verify-otp|reset-password)/.test(
    url,
  );

// A 401 outside the auth entry flows means the backend session is
// gone: drop the local session and send the user to their login tab.
// Auth-entry 401s (wrong password/code) stay form errors.
httpClient.interceptors.response.use(
  (response) => response,
  (error: unknown) => {
    if (
      axios.isAxiosError(error) &&
      error.response?.status === 401 &&
      !isAuthEntryRequest(error.config?.url) &&
      typeof window !== "undefined" &&
      !window.location.pathname.startsWith("/login")
    ) {
      const scope = useAuthStore.getState().session?.user.scope ?? "admin";
      useAuthStore.getState().clearSession();
      window.location.assign(`/login?role=${scope}`);
    }
    return Promise.reject(error);
  },
);
