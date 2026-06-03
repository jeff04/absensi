import type { Role } from "@/types/auth";

export const roleDashboardPath: Record<Role, string> = {
  admin: "/dashboard/admin",
  teacher: "/dashboard/teacher",
  homeroom: "/dashboard/homeroom",
  counselor: "/dashboard/counselor",
};

export const roleRoutePrefixes: Record<Role, string> = {
  admin: "/dashboard/admin",
  teacher: "/dashboard/teacher",
  homeroom: "/dashboard/homeroom",
  counselor: "/dashboard/counselor",
};

export function isRole(value: string | null | undefined): value is Role {
  return (
    value === "admin" ||
    value === "teacher" ||
    value === "homeroom" ||
    value === "counselor"
  );
}

export function getDefaultDashboardPath(role: Role) {
  return roleDashboardPath[role];
}

export function getRequiredRoleForPath(pathname: string): Role | null {
  const route = Object.entries(roleRoutePrefixes).find(([, prefix]) => {
    return pathname === prefix || pathname.startsWith(`${prefix}/`);
  });

  return route?.[0] as Role | null;
}

export function canAccessRolePath(pathname: string, role: Role) {
  const requiredRole = getRequiredRoleForPath(pathname);
  return !requiredRole || requiredRole === role;
}
