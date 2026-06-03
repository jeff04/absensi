import { PageHeader } from "@/components/layout/page-header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { requireRole } from "@/lib/auth/session";

export default async function AdminSettingsPage() {
  await requireRole("admin");

  return (
    <div>
      <PageHeader title="Settings" />
      <Card>
        <CardHeader>
          <CardTitle>Konfigurasi Sistem</CardTitle>
          <CardDescription>
            Pengaturan absensi akan ditambahkan pada tahap berikutnya.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            Fondasi auth, RBAC, dan user management sudah aktif.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
