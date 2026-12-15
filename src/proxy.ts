import { NextRequest, NextResponse } from "next/server";
import { auth } from "./auth";

const PUBLIC_ROUTES = ["/"];
const PUBLIC_APIS = ["/api/auth"];

export async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Public routes
  if (PUBLIC_ROUTES.includes(pathname)) {
    return NextResponse.next();
  }

  // Public APIs
  if (PUBLIC_APIS.some((api) => pathname.startsWith(api))) {
    return NextResponse.next();
  }

  // Authentication
  const session = await auth();

  if (!session?.user) {
    if (pathname.startsWith("/api")) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    return NextResponse.redirect(new URL("/", req.url));
  }

  const role = session.user.role;

  // Admin routes
  if (pathname.startsWith("/admin")) {
    if (role !== "admin") {
      return NextResponse.redirect(new URL("/", req.url));
    }
  }

  // Partner routes
  if (pathname.startsWith("/partner")) {
    const isOnboarding = pathname.startsWith("/partner/onboarding");

    if (!isOnboarding && role !== "partner") {
      return NextResponse.redirect(new URL("/", req.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
