import { redirect } from "next/navigation";

import { getDefaultDashboardPath } from "@/lib/auth/rbac";
import { createClient } from "@/lib/supabase/server";
import type { AuthUser, Profile, Role } from "@/types/auth";

export type CurrentAuth = {
  user: AuthUser;
  profile: Profile;
};

export async function getCurrentAuth(): Promise<CurrentAuth | null> {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getClaims();

  if (error || !data?.claims?.sub) {
    return null;
  }

  const userId = data.claims.sub;
  const email =
    typeof data.claims.email === "string" ? data.claims.email : "";

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", userId)
    .single();

  if (profileError || !profile) {
    return null;
  }

  return {
    user: {
      id: userId,
      email: email || profile.email,
    },
    profile,
  };
}

export async function requireAuth() {
  const auth = await getCurrentAuth();

  if (!auth) {
    redirect("/auth/login");
  }

  if (!auth.profile.active) {
    redirect("/unauthorized");
  }

  return auth;
}

export async function requireRole(role: Role) {
  const auth = await requireAuth();

  if (auth.profile.role !== role) {
    redirect("/unauthorized");
  }

  return auth;
}

export async function redirectToDashboardIfAuthenticated() {
  const auth = await getCurrentAuth();

  if (auth?.profile.active) {
    redirect(getDefaultDashboardPath(auth.profile.role));
  }
}
