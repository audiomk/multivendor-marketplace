import { auth } from "@/auth";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import type { Session } from "next-auth"; // optional if you want strong typing

// Extend NextRequest to include auth
interface AuthenticatedRequest extends NextRequest {
  auth?: Session | null;
}

export default function middleware(req: AuthenticatedRequest) {
  const { pathname } = req.nextUrl;
  const session = req.auth;
  const user = session?.user as { role?: string; vendorProfile?: { isApproved?: boolean } };

  if (
    !session &&
    (pathname.startsWith("/vendor") ||
      pathname.startsWith("/admin") ||
      pathname.startsWith("/account"))
  ) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  if (user?.role === "buyer" && pathname.startsWith("/vendor")) {
    return NextResponse.redirect(new URL("/become-vendor", req.url));
  }

  if (user?.role !== "admin" && pathname.startsWith("/admin")) {
    return NextResponse.redirect(new URL("/", req.url));
  }

  if (
    user?.role === "vendor" &&
    !user?.vendorProfile?.isApproved &&
    pathname.startsWith("/vendor")
  ) {
    return NextResponse.redirect(new URL("/vendor/pending", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/vendor/:path*", "/admin/:path*", "/account/:path*"],
};
