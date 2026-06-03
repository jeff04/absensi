import { PageHeader } from "@/components/layout/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { requireRole } from "@/lib/auth/session";

export default async function CounselorDashboardPage() {
  await requireRole("counselor");

  return (
    <div>
      <PageHeader title="Selamat Datang Guru BK" />
      <Card>
        <CardHeader>
          <CardTitle>Dashboard Guru BK</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            Area kerja guru BK sudah terlindungi oleh RBAC.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
