import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Check if the route is protected (starts with /admin)
  if (pathname.startsWith("/admin")) {
    // Check for auth token in cookies
    const token = request.cookies.get("auth_token")?.value

    if (!token) {
      // Redirect to login if no token
      const loginUrl = new URL("/login", request.url)
      loginUrl.searchParams.set("redirect", pathname)
      return NextResponse.redirect(loginUrl)
    }
  }

  // Allow the request to continue
  return NextResponse.next()
}

export const config = {
  matcher: [
    "/admin/:path*",
  ],
}
