import Link from "next/link";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function UnauthorizedPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-10">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Akses ditolak</CardTitle>
          <CardDescription>
            Role akun Anda tidak memiliki izin untuk membuka halaman ini.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button asChild>
            <Link href="/">Kembali ke dashboard</Link>
          </Button>
        </CardContent>
      </Card>
    </main>
  );
}
