import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Routes that require a valid sys_auth cookie
const PROTECTED = ["/system"];

export function middleware(req: NextRequest) {
  const isAuthenticated = req.cookies.get("sys_auth")?.value === "1";
  const { pathname } = req.nextUrl;

  // Already authenticated → skip login, go home
  if (isAuthenticated && pathname === "/login") {
    return NextResponse.redirect(new URL("/", req.url));
  }

  const needsAuth = PROTECTED.some(
    (p) => pathname === p || pathname.startsWith(`${p}/`)
  );

  if (needsAuth && !isAuthenticated) {
    const loginUrl = new URL("/login", req.url);
    loginUrl.searchParams.set("from", pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon\\.ico|api/webhook|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|woff2?|ttf|otf|eot)$).*)",
  ],
};
