import { PageHeader } from "@/components/layout/page-header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { requireAuth } from "@/lib/auth/session";
import { ProfileForm } from "@/app/dashboard/profile/profile-form";
import { roleLabels } from "@/types/auth";

export default async function ProfilePage() {
  const { profile } = await requireAuth();

  return (
    <div>
      <PageHeader title="Profile" />
      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle>{profile.full_name}</CardTitle>
          <CardDescription>{roleLabels[profile.role]}</CardDescription>
        </CardHeader>
        <CardContent>
          <ProfileForm profile={profile} />
        </CardContent>
      </Card>
    </div>
  );
}
