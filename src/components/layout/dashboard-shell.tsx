"use client";

import {
  BookOpenCheck,
  GraduationCap,
  Home,
  LogOut,
  Menu,
  Settings,
  ShieldCheck,
  User,
  Users,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

import { AuthStoreProvider } from "@/components/layout/auth-store-provider";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { logoutAction } from "@/lib/auth/actions";
import { cn } from "@/lib/utils";
import type { AuthUser, Profile, Role } from "@/types/auth";
import { roleLabels } from "@/types/auth";

type NavItem = {
  title: string;
  href: string;
  icon: ReactNode;
};

const navItemsByRole: Record<Role, NavItem[]> = {
  admin: [
    {
      title: "Dashboard",
      href: "/dashboard/admin",
      icon: <Home className="size-4" />,
    },
    {
      title: "Users",
      href: "/dashboard/admin/users",
      icon: <Users className="size-4" />,
    },
    {
      title: "Settings",
      href: "/dashboard/admin/settings",
      icon: <Settings className="size-4" />,
    },
  ],
  teacher: [
    {
      title: "Dashboard",
      href: "/dashboard/teacher",
      icon: <Home className="size-4" />,
    },
    {
      title: "Profile",
      href: "/dashboard/profile",
      icon: <User className="size-4" />,
    },
  ],
  homeroom: [
    {
      title: "Dashboard",
      href: "/dashboard/homeroom",
      icon: <Home className="size-4" />,
    },
    {
      title: "Profile",
      href: "/dashboard/profile",
      icon: <User className="size-4" />,
    },
  ],
  counselor: [
    {
      title: "Dashboard",
      href: "/dashboard/counselor",
      icon: <Home className="size-4" />,
    },
    {
      title: "Profile",
      href: "/dashboard/profile",
      icon: <User className="size-4" />,
    },
  ],
};

type DashboardShellProps = {
  user: AuthUser;
  profile: Profile;
  children: ReactNode;
};

export function DashboardShell({
  user,
  profile,
  children,
}: DashboardShellProps) {
  const pathname = usePathname();
  const navItems = navItemsByRole[profile.role];

  return (
    <div className="min-h-screen bg-muted/40">
      <AuthStoreProvider profile={profile} user={user} />
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-72 border-r bg-background lg:block">
        <SidebarContent
          navItems={navItems}
          pathname={pathname}
          role={profile.role}
        />
      </aside>

      <div className="lg:pl-72">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b bg-background/95 px-4 backdrop-blur supports-[backdrop-filter]:bg-background/80 sm:px-6">
          <div className="flex items-center gap-3">
            <Sheet>
              <SheetTrigger asChild>
                <Button
                  aria-label="Buka menu"
                  className="lg:hidden"
                  size="icon"
                  variant="outline"
                >
                  <Menu className="size-4" />
                </Button>
              </SheetTrigger>
              <SheetContent>
                <SheetHeader className="border-b">
                  <SheetTitle>Menu</SheetTitle>
                </SheetHeader>
                <SidebarContent
                  navItems={navItems}
                  pathname={pathname}
                  role={profile.role}
                />
              </SheetContent>
            </Sheet>
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-muted-foreground">
                Sistem Absensi Salat Berjamaah
              </p>
              <h1 className="truncate text-lg font-semibold tracking-normal">
                {roleLabels[profile.role]}
              </h1>
            </div>
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button className="max-w-48 justify-start px-2" variant="ghost">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
                  {profile.full_name.slice(0, 1).toUpperCase()}
                </span>
                <span className="hidden min-w-0 text-left sm:block">
                  <span className="block truncate text-sm font-medium">
                    {profile.full_name}
                  </span>
                  <span className="block truncate text-xs text-muted-foreground">
                    {roleLabels[profile.role]}
                  </span>
                </span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-64">
              <DropdownMenuLabel>
                <span className="block truncate">{profile.full_name}</span>
                <span className="block truncate text-xs font-normal text-muted-foreground">
                  {user.email}
                </span>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link href="/dashboard/profile">
                  <User className="size-4" />
                  Profile
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <form action={logoutAction}>
                <DropdownMenuItem
                  onClick={async () => {
                    await logoutAction();
                  }}
                >
                  <LogOut className="size-4" />
                  Logout
                </DropdownMenuItem>
              </form>
            </DropdownMenuContent>
          </DropdownMenu>
        </header>

        <main className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 lg:py-8">
          {children}
        </main>
      </div>
    </div>
  );
}

function SidebarContent({
  navItems,
  pathname,
  role,
}: {
  navItems: NavItem[];
  pathname: string;
  role: Role;
}) {
  return (
    <div className="flex h-full flex-col">
      <div className="flex h-16 items-center gap-3 border-b px-6">
        <div className="flex size-10 items-center justify-center rounded-md bg-primary text-primary-foreground">
          {role === "admin" ? (
            <ShieldCheck className="size-5" />
          ) : role === "teacher" ? (
            <GraduationCap className="size-5" />
          ) : (
            <BookOpenCheck className="size-5" />
          )}
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold">Absensi Salat</p>
          <p className="truncate text-xs text-muted-foreground">
            {roleLabels[role]}
          </p>
        </div>
      </div>
      <nav className="flex-1 space-y-1 px-3 py-4">
        {navItems.map((item) => {
          const active =
            pathname === item.href || pathname.startsWith(`${item.href}/`);

          return (
            <Link
              className={cn(
                "flex h-10 items-center gap-3 rounded-md px-3 text-sm font-medium transition-colors hover:bg-secondary",
                active
                  ? "bg-secondary text-secondary-foreground"
                  : "text-muted-foreground",
              )}
              href={item.href}
              key={item.href}
            >
              {item.icon}
              {item.title}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
