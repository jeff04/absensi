import { PageHeader } from "@/components/layout/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { requireRole } from "@/lib/auth/session";

export default async function HomeroomDashboardPage() {
  await requireRole("homeroom");

  return (
    <div>
      <PageHeader title="Selamat Datang Wali Kelas" />
      <Card>
        <CardHeader>
          <CardTitle>Dashboard Wali Kelas</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            Area kerja wali kelas sudah terlindungi oleh RBAC.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
