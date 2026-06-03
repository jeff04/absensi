import { Users } from "lucide-react";

import { PageHeader } from "@/components/layout/page-header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { requireRole } from "@/lib/auth/session";

export default async function AdminDashboardPage() {
  await requireRole("admin");

  return (
    <div>
      <PageHeader
        description="Panel awal untuk pengelolaan akun dan konfigurasi sistem."
        title="Selamat Datang Admin"
      />
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="size-5 text-primary" />
            Ringkasan Akses
          </CardTitle>
          <CardDescription>
            Admin dapat membaca, membuat, mengubah, dan menghapus data profil.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            Fitur absensi belum dibuat pada tahap ini.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
