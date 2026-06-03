"use server";

import { redirect } from "next/navigation";

import { getDefaultDashboardPath } from "@/lib/auth/rbac";
import { createClient } from "@/lib/supabase/server";
import { loginSchema, type LoginValues } from "@/validators/login-schema";

export type LoginActionState = {
  message: string;
};

export async function loginAction(
  values: LoginValues,
): Promise<LoginActionState> {
  const parsed = loginSchema.safeParse(values);

  if (!parsed.success) {
    return {
      message:
        parsed.error.issues[0]?.message ?? "Email atau password tidak valid.",
    };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword(parsed.data);

  if (error) {
    return {
      message: "Email atau password salah.",
    };
  }

  const { data: claimsData, error: claimsError } =
    await supabase.auth.getClaims();

  if (claimsError || !claimsData?.claims?.sub) {
    return {
      message: "Sesi login tidak valid. Silakan coba lagi.",
    };
  }

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("role, active")
    .eq("id", claimsData.claims.sub)
    .single();

  if (profileError || !profile) {
    return {
      message: "Profil pengguna belum tersedia.",
    };
  }

  if (!profile.active) {
    return {
      message: "Akun ini sedang dinonaktifkan.",
    };
  }

  redirect(getDefaultDashboardPath(profile.role));
}
