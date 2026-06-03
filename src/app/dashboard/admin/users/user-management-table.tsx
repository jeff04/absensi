"use client";

import { CheckCircle2, Save, XCircle } from "lucide-react";
import { useActionState } from "react";
import { useFormStatus } from "react-dom";

import {
  initialMutationState,
  updateUserProfileAction,
} from "@/lib/auth/actions";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { Profile, Role } from "@/types/auth";
import { roleLabels, roles } from "@/types/auth";

type UserManagementTableProps = {
  profiles: Profile[];
};

export function UserManagementTable({ profiles }: UserManagementTableProps) {
  if (profiles.length === 0) {
    return (
      <div className="rounded-lg border bg-background p-6 text-sm text-muted-foreground">
        Belum ada profil pengguna.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {profiles.map((profile) => (
        <UserRowForm key={profile.id} profile={profile} />
      ))}
    </div>
  );
}

function UserRowForm({ profile }: { profile: Profile }) {
  const [state, formAction] = useActionState(
    updateUserProfileAction,
    initialMutationState,
  );

  return (
    <form
      action={formAction}
      className="rounded-lg border bg-background p-4 shadow-sm"
    >
      <input name="id" type="hidden" value={profile.id} />
      <div className="grid gap-4 lg:grid-cols-[1fr_180px_120px_auto] lg:items-end">
        <div className="space-y-2">
          <Label htmlFor={`full_name-${profile.id}`}>Nama</Label>
          <Input
            defaultValue={profile.full_name}
            id={`full_name-${profile.id}`}
            name="full_name"
            required
          />
          <p className="truncate text-xs text-muted-foreground">
            {profile.email}
          </p>
        </div>
        <div className="space-y-2">
          <Label htmlFor={`role-${profile.id}`}>Role</Label>
          <select
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            defaultValue={profile.role}
            id={`role-${profile.id}`}
            name="role"
          >
            {roles.map((role) => (
              <option key={role} value={role}>
                {roleLabels[role as Role]}
              </option>
            ))}
          </select>
        </div>
        <label className="flex h-10 items-center gap-2 rounded-md border px-3 text-sm">
          <input
            defaultChecked={profile.active}
            name="active"
            type="checkbox"
          />
          Aktif
        </label>
        <SaveButton />
      </div>
      {state.message ? (
        <Alert
          className="mt-4"
          variant={state.ok ? "default" : "destructive"}
        >
          {state.ok ? (
            <CheckCircle2 className="size-4" />
          ) : (
            <XCircle className="size-4" />
          )}
          <AlertTitle>{state.ok ? "Berhasil" : "Gagal"}</AlertTitle>
          <AlertDescription>{state.message}</AlertDescription>
        </Alert>
      ) : null}
    </form>
  );
}

function SaveButton() {
  const { pending } = useFormStatus();

  return (
    <Button disabled={pending} type="submit">
      <Save className="size-4" />
      {pending ? "Simpan..." : "Simpan"}
    </Button>
  );
}
