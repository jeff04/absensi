"use client";

import { CheckCircle2, XCircle } from "lucide-react";
import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { initialMutationState } from "@/lib/auth/types";
import { updateOwnProfileAction } from "@/lib/auth/actions";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { Profile } from "@/types/auth";

type ProfileFormProps = {
  profile: Profile;
};

export function ProfileForm({ profile }: ProfileFormProps) {
  const [state, formAction] = useActionState(
    updateOwnProfileAction,
    initialMutationState,
  );

  return (
    <form action={formAction} className="space-y-5">
      {state.message ? (
        <Alert variant={state.ok ? "default" : "destructive"}>
          {state.ok ? (
            <CheckCircle2 className="size-4" />
          ) : (
            <XCircle className="size-4" />
          )}
          <AlertTitle>{state.ok ? "Berhasil" : "Gagal"}</AlertTitle>
          <AlertDescription>{state.message}</AlertDescription>
        </Alert>
      ) : null}
      <div className="space-y-2">
        <Label htmlFor="full_name">Nama lengkap</Label>
        <Input
          defaultValue={profile.full_name}
          id="full_name"
          name="full_name"
          required
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input
          disabled
          id="email"
          name="email"
          type="email"
          value={profile.email}
        />
      </div>
      <SubmitButton />
    </form>
  );
}

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Button disabled={pending} type="submit">
      {pending ? "Menyimpan..." : "Simpan profil"}
    </Button>
  );
}
