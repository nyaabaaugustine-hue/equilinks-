import { NextResponse, type NextRequest } from "next/server";

const ADMIN_ENABLED = process.env.NODE_ENV !== "production" || process.env.ENABLE_ADMIN_PREVIEW === "true";

export function middleware(request: NextRequest) {
  if (request.nextUrl.pathname.startsWith("/admin") && !ADMIN_ENABLED) {
    return new NextResponse("Not found", {
      status: 404,
      headers: { "content-type": "text/plain; charset=utf-8", "x-robots-tag": "noindex" }
    });
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin", "/admin/:path*"]
};
