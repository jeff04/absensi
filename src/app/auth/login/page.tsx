import { LoginForm } from "@/app/auth/login/login-form";
import { redirectToDashboardIfAuthenticated } from "@/lib/auth/session";

export default async function LoginPage() {
  await redirectToDashboardIfAuthenticated();

  return (
    <main className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top_left,hsl(var(--secondary)),transparent_32rem)] px-4 py-10">
      <div className="w-full max-w-md space-y-6">
        <div className="space-y-2 text-center">
          <p className="text-sm font-medium uppercase tracking-wide text-primary">
            Sistem Sekolah
          </p>
          <h1 className="text-2xl font-semibold tracking-normal">
            Sistem Absensi Salat Berjamaah
          </h1>
          <p className="text-sm text-muted-foreground">
            Fondasi akses untuk admin, guru, wali kelas, dan guru BK.
          </p>
        </div>
        <LoginForm />
      </div>
    </main>
  );
}
