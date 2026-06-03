import type { User } from "@supabase/supabase-js";

export const roles = ["admin", "teacher", "homeroom", "counselor"] as const;

export type Role = (typeof roles)[number];

export type Profile = {
  id: string;
  full_name: string;
  email: string;
  role: Role;
  active: boolean;
  created_at: string;
  updated_at: string;
};

export type AuthUser = Pick<User, "id" | "email"> & {
  email: string;
};

export const roleLabels: Record<Role, string> = {
  admin: "Admin",
  teacher: "Guru",
  homeroom: "Wali Kelas",
  counselor: "Guru BK",
};
