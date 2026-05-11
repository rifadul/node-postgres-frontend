import { NextResponse, type NextRequest } from "next/server";
import { AUTH_PATHS, PUBLIC_PATHS, ROUTES } from "@/constants/routes";

const ACCESS_COOKIE = "accessToken";
const REFRESH_COOKIE = "refreshToken";

function hasSessionCookies(req: NextRequest): boolean {
  return req.cookies.has(ACCESS_COOKIE) || req.cookies.has(REFRESH_COOKIE);
}

function isAuthRoute(pathname: string): boolean {
  for (const path of AUTH_PATHS) {
    if (pathname === path || pathname.startsWith(`${path}/`)) return true;
  }
  return false;
}

function isPublicRoute(pathname: string): boolean {
  return PUBLIC_PATHS.has(pathname);
}

export function middleware(req: NextRequest) {
  const { pathname, search } = req.nextUrl;
  const authed = hasSessionCookies(req);

  if (isAuthRoute(pathname)) {
    if (authed) {
      return NextResponse.redirect(new URL(ROUTES.DASHBOARD, req.url));
    }
    return NextResponse.next();
  }

  if (isPublicRoute(pathname)) {
    return NextResponse.next();
  }

  if (!authed) {
    const url = new URL(ROUTES.LOGIN, req.url);
    if (pathname !== ROUTES.HOME) {
      url.searchParams.set("redirect", `${pathname}${search}`);
    }
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)",
  ],
};
