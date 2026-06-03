import { PageHeader } from "@/components/layout/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { requireRole } from "@/lib/auth/session";

export default async function TeacherDashboardPage() {
  await requireRole("teacher");

  return (
    <div>
      <PageHeader title="Selamat Datang Guru" />
      <Card>
        <CardHeader>
          <CardTitle>Dashboard Guru</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            Area kerja guru sudah terlindungi oleh RBAC.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
