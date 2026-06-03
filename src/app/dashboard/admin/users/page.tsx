import { PageHeader } from "@/components/layout/page-header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { requireRole } from "@/lib/auth/session";
import { createClient } from "@/lib/supabase/server";
import { UserManagementTable } from "@/app/dashboard/admin/users/user-management-table";

export default async function AdminUsersPage() {
  await requireRole("admin");
  const supabase = await createClient();
  const { data: profiles, error } = await supabase
    .from("profiles")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <div>
      <PageHeader
        description="Kelola nama, role, dan status aktif pengguna."
        title="Users"
      />
      <Card>
        <CardHeader>
          <CardTitle>Daftar Pengguna</CardTitle>
          <CardDescription>
            Perubahan role berlaku setelah user membuka request berikutnya.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {error ? (
            <p className="text-sm text-destructive">{error.message}</p>
          ) : (
            <UserManagementTable profiles={profiles ?? []} />
          )}
        </CardContent>
      </Card>
    </div>
  );
}
