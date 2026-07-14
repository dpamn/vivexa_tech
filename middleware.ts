import { NextResponse, type NextRequest } from "next/server";
import { authCookieName, verifyAdminToken } from "@/lib/auth";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const needsAdmin =
    pathname.startsWith("/admin") ||
    (pathname.startsWith("/api/admin") && !pathname.startsWith("/api/admin/public"));

  if (!needsAdmin) {
    return NextResponse.next();
  }

  const token = request.cookies.get(authCookieName)?.value;
  const admin = await verifyAdminToken(token);

  if (admin) {
    return NextResponse.next();
  }

  if (pathname.startsWith("/api/")) {
    return NextResponse.json({ ok: false, message: "Unauthorized" }, { status: 401 });
  }

  const loginUrl = new URL("/auth/login", request.url);
  loginUrl.searchParams.set("next", pathname);
  return NextResponse.redirect(loginUrl);
}

export const config = {
  matcher: ["/admin/:path*", "/api/admin/:path*"]
};
