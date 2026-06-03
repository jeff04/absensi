"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";

import { requireAuth, requireRole } from "@/lib/auth/session";
import { createClient } from "@/lib/supabase/server";
import { roleLabels, roles } from "@/types/auth";
import type { MutationState } from "@/lib/auth/types";
const updateOwnProfileSchema = z.object({
  full_name: z.string().trim().min(2, "Nama minimal 2 karakter."),
});

const updateUserProfileSchema = z.object({
  id: z.string().uuid(),
  full_name: z.string().trim().min(2, "Nama minimal 2 karakter."),
  role: z.enum(roles),
  active: z.enum(["on"]).optional(),
});

export async function logoutAction() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/auth/login");
}

export async function updateOwnProfileAction(
  _previousState: MutationState,
  formData: FormData,
): Promise<MutationState> {
  const auth = await requireAuth();
  const parsed = updateOwnProfileSchema.safeParse({
    full_name: formData.get("full_name"),
  });

  if (!parsed.success) {
    return {
      ok: false,
      message: parsed.error.issues[0]?.message ?? "Data profil tidak valid.",
    };
  }

  const supabase = await createClient();
  const { error } = await supabase
    .from("profiles")
    .update({ full_name: parsed.data.full_name })
    .eq("id", auth.user.id);

  if (error) {
    return {
      ok: false,
      message: error.message,
    };
  }

  revalidatePath("/dashboard/profile");
  return {
    ok: true,
    message: "Profil berhasil diperbarui.",
  };
}

export async function updateUserProfileAction(
  _previousState: MutationState,
  formData: FormData,
): Promise<MutationState> {
  await requireRole("admin");
  const parsed = updateUserProfileSchema.safeParse({
    id: formData.get("id"),
    full_name: formData.get("full_name"),
    role: formData.get("role"),
    active: formData.get("active") ?? undefined,
  });

  if (!parsed.success) {
    return {
      ok: false,
      message: parsed.error.issues[0]?.message ?? "Data pengguna tidak valid.",
    };
  }

  const supabase = await createClient();
  const { error } = await supabase
    .from("profiles")
    .update({
      full_name: parsed.data.full_name,
      role: parsed.data.role,
      active: parsed.data.active === "on",
    })
    .eq("id", parsed.data.id);

  if (error) {
    return {
      ok: false,
      message: error.message,
    };
  }

  revalidatePath("/dashboard/admin/users");
  return {
    ok: true,
    message: `Profil ${roleLabels[parsed.data.role]} berhasil diperbarui.`,
  };
}
