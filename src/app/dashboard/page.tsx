import { redirect } from "next/navigation";

import { getDefaultDashboardPath } from "@/lib/auth/rbac";
import { requireAuth } from "@/lib/auth/session";

export default async function DashboardIndexPage() {
  const { profile } = await requireAuth();
  redirect(getDefaultDashboardPath(profile.role));
}
