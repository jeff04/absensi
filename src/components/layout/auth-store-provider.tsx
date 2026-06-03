"use client";

import { useEffect } from "react";

import { useAuthStore } from "@/hooks/auth-store";
import type { AuthUser, Profile } from "@/types/auth";

type AuthStoreProviderProps = {
  user: AuthUser;
  profile: Profile;
};

export function AuthStoreProvider({ user, profile }: AuthStoreProviderProps) {
  const setAuth = useAuthStore((state) => state.setAuth);

  useEffect(() => {
    setAuth(user, profile);
  }, [profile, setAuth, user]);

  return null;
}
