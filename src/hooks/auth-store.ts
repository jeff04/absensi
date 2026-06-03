"use client";

import { create } from "zustand";

import type { AuthUser, Profile } from "@/types/auth";

type AuthState = {
  user: AuthUser | null;
  profile: Profile | null;
  loading: boolean;
  setAuth: (user: AuthUser | null, profile: Profile | null) => void;
  setLoading: (loading: boolean) => void;
  reset: () => void;
};

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  profile: null,
  loading: true,
  setAuth: (user, profile) => set({ user, profile, loading: false }),
  setLoading: (loading) => set({ loading }),
  reset: () => set({ user: null, profile: null, loading: false }),
}));
