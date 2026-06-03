# Sistem Absensi Salat Berjamaah Sekolah

Fondasi production-ready untuk aplikasi sekolah berbasis Next.js 15 App Router, TypeScript, Tailwind CSS, shadcn/ui, Supabase Auth SSR, React Hook Form, Zod, Zustand, dan Lucide React.

Tahap ini mencakup authentication, RBAC, protected routes, dashboard layout, database awal, RLS policies, dan user management dasar. Fitur absensi belum dibuat.

## Tech Stack

- Next.js 15 App Router
- TypeScript
- Tailwind CSS
- shadcn/ui
- Supabase
- Supabase Auth SSR
- React Hook Form
- Zod
- Zustand
- Lucide React

## Struktur Utama

```txt
src/
  app/
    auth/login/
    dashboard/
    unauthorized/
  components/
    layout/
    ui/
  hooks/
  lib/
    auth/
    supabase/
  types/
  validators/
  middleware.ts
supabase/
  migrations/
```

## Instalasi

```bash
npm install
```

Jika npm tidak dapat menulis cache global, gunakan cache lokal:

```bash
npm install --cache .npm-cache
```

## Environment Variables

Buat file `.env.local` di root project:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

Isi nilainya dari Supabase Dashboard:

- `NEXT_PUBLIC_SUPABASE_URL`: Project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`: anon/public key Supabase

## Konfigurasi Supabase

1. Buat project baru di Supabase.
2. Buka Authentication > Providers.
3. Aktifkan Email provider.
4. Buka Authentication > URL Configuration.
5. Tambahkan redirect/site URL untuk lokal dan Vercel:

```txt
http://localhost:3000
```

Tambahkan juga domain production Vercel setelah deployment dibuat.

## Menjalankan Migration

Migration tersedia di:

```txt
supabase/migrations/20260602000000_create_profiles_and_rbac.sql
```

Dengan Supabase CLI:

```bash
supabase login
supabase link
supabase db push
```

Atau jalankan isi file SQL migration melalui Supabase Dashboard > SQL Editor.

Migration membuat:

- Table `public.profiles`
- Trigger `public.handle_new_user()` setelah insert `auth.users`
- Trigger `public.set_updated_at()`
- RLS policies untuk admin dan user biasa
- Function `public.current_user_role()` untuk RBAC policies
- Trigger proteksi agar user biasa tidak bisa mengubah `role`, `active`, `email`, atau `id`

## Membuat Admin Pertama

1. Buat user melalui Supabase Dashboard > Authentication > Users.
2. Jalankan SQL berikut di Supabase SQL Editor:

```sql
update public.profiles
set role = 'admin'
where id = (
  select id
  from auth.users
  order by created_at asc
  limit 1
);
```

Setelah admin pertama tersedia, role dan status aktif user lain bisa dikelola dari `/dashboard/admin/users`.

## Menjalankan Project

```bash
npm run dev
```

Buka:

```txt
http://localhost:3000
```

Route utama:

- `/auth/login`
- `/dashboard/admin`
- `/dashboard/teacher`
- `/dashboard/homeroom`
- `/dashboard/counselor`
- `/dashboard/admin/users`
- `/dashboard/profile`
- `/unauthorized`

## Security

- Session dikelola melalui Supabase Auth SSR dan cookies.
- Login dan logout dijalankan server-side.
- Middleware memanggil `supabase.auth.getClaims()` untuk validasi server-side.
- Route dashboard dilindungi middleware dan pemeriksaan role di server component.
- RBAC route:
  - `/dashboard/admin` hanya `admin`
  - `/dashboard/teacher` hanya `teacher`
  - `/dashboard/homeroom` hanya `homeroom`
  - `/dashboard/counselor` hanya `counselor`
- RLS aktif dan dipaksa pada table `profiles`.
- User biasa hanya dapat membaca dan mengubah profil sendiri.
- Protected profile fields dijaga trigger database agar tidak terjadi privilege escalation.
- Response auth diberi `Cache-Control: private, no-store`.

## Build Production

```bash
npm run build
npm run start
```

## Deploy ke Vercel

1. Push project ke repository Git.
2. Import repository di Vercel.
3. Set Environment Variables:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

4. Jalankan migration Supabase sebelum aplikasi dipakai.
5. Deploy.

Build command:

```bash
npm run build
```

Output framework akan otomatis terdeteksi sebagai Next.js.
