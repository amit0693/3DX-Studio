import { auth } from "@/lib/auth";
import { NextResponse } from "next/server";

const PUBLIC_PATHS = ["/", "/services", "/materials", "/about", "/contact", "/faq", "/blog"];
const AUTH_PATHS = ["/login", "/signup"];
const CUSTOMER_PATHS = ["/dashboard", "/quote", "/upload", "/track"];
const ADMIN_PATHS = ["/admin"];

export default auth((req) => {
  const { pathname } = req.nextUrl;
  const session = req.auth;

  // Redirect logged-in users away from auth pages
  if (AUTH_PATHS.some((p) => pathname.startsWith(p)) && session) {
    return NextResponse.redirect(new URL("/dashboard", req.url));
  }

  // Protect customer routes
  if (CUSTOMER_PATHS.some((p) => pathname.startsWith(p)) && !session) {
    return NextResponse.redirect(
      new URL(`/login?callbackUrl=${encodeURIComponent(pathname)}`, req.url)
    );
  }

  // Protect admin routes
  if (ADMIN_PATHS.some((p) => pathname.startsWith(p))) {
    if (!session) {
      return NextResponse.redirect(new URL("/login", req.url));
    }
    if (session.user.role !== "admin" && session.user.role !== "staff") {
      return NextResponse.redirect(new URL("/dashboard", req.url));
    }
  }

  return NextResponse.next();
});

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|public).*)"],
};
