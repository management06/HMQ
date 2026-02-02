import { create } from "zustand";
import { authClient } from "@/lib/auth-client";

const API_BASE = process.env.NEXT_PUBLIC_API_BASE || "";

export type User = {
  id: string;
  email: string;
  name?: string;
  role?: string;
  emailVerified?: boolean;
};

type AuthState = {
  user: User | null;
  loading: boolean;
  setUser: (u: User | null) => void;
  fetchSession: () => Promise<void>;
  signUp: (payload: { email: string; name: string; password: string; image?: string; callbackURL?: string }) => Promise<any>;
  signOut: () => Promise<void>;
};

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  loading: false,
  setUser: (u) => set({ user: u }),

  fetchSession: async () => {
    set({ loading: true });
    try {
      const { data } = await authClient.getSession();
      set({ user: data?.user ?? null });
    } catch (e) {
      set({ user: null });
    } finally {
      set({ loading: false });
    }
  },

  signUp: async (payload) => {
    // Use the Better Auth client to sign up so cookies and behavior are handled by the lib
    const res = await authClient.signUp.email({ ...payload }, { credentials: "include" });

    if (res.error) {
      throw new Error(res.error?.message || "Signup failed");
    }

    const data = res.data;

    // If a user object is returned (session created or partial user), hydrate the store
    if (data?.user) {
      set({ user: data.user });
    }

    return data;
  },

  signOut: async () => {
    try {
      const res = await authClient.signOut({}, { credentials: "include" });
      if (res.error) {
        console.warn("Sign out error:", res.error);
      }
    } catch (e) {
      // ignore network errors
    } finally {
      set({ user: null });
    }
  },
}));

export default useAuthStore;
