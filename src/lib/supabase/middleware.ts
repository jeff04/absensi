import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

import {
  canAccessRolePath,
  getDefaultDashboardPath,
} from "@/lib/auth/rbac";
import { getSupabaseConfig } from "@/lib/supabase/env";
import type { Database } from "@/types/database";

const publicRoutes = ["/auth/login", "/unauthorized"];
const secureCookieOptions = {
  httpOnly: true,
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
  path: "/",
};

function isPublicRoute(pathname: string) {
  return publicRoutes.some((route) => pathname === route);
}

function noStore(response: NextResponse) {
  response.headers.set("Cache-Control", "private, no-store");
  return response;
}

function redirectTo(request: NextRequest, pathname: string) {
  const url = request.nextUrl.clone();
  url.pathname = pathname;
  url.search = "";
  return noStore(NextResponse.redirect(url));
}

function redirectToLogin(request: NextRequest) {
  const url = request.nextUrl.clone();
  url.pathname = "/auth/login";
  url.searchParams.set("redirectedFrom", request.nextUrl.pathname);
  return noStore(NextResponse.redirect(url));
}

export async function updateSession(request: NextRequest) {
  const { supabaseUrl, supabaseAnonKey } = getSupabaseConfig();
  let response = NextResponse.next({
    request,
  });

  const supabase = createServerClient<Database>(
    supabaseUrl,
    supabaseAnonKey,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => {
            request.cookies.set(name, value);
          });

          response = NextResponse.next({
            request,
          });

          cookiesToSet.forEach(({ name, value, options }) => {
            response.cookies.set(name, value, {
              ...options,
              ...secureCookieOptions,
            });
          });
        },
      },
    },
  );

  const pathname = request.nextUrl.pathname;
  const { data, error } = await supabase.auth.getClaims();
  const userId = data?.claims?.sub;

  if (error || !userId) {
    if (isPublicRoute(pathname)) {
      return noStore(response);
    }

    return redirectToLogin(request);
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("role, active")
    .eq("id", userId)
    .single();

  if (!profile || !profile.active) {
    if (pathname === "/unauthorized") {
      return noStore(response);
    }

    return redirectTo(request, "/unauthorized");
  }

  if (pathname === "/auth/login") {
    return redirectTo(request, getDefaultDashboardPath(profile.role));
  }

  if (!canAccessRolePath(pathname, profile.role)) {
    return redirectTo(request, "/unauthorized");
  }

  return noStore(response);
}
