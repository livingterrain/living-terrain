import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getPublicGrowingIdeas } from "@/lib/observatory/growing-ideas-data";

/**
 * Withheld forming investigations keep their records, but their routes
 * must not resolve as public pages while none are approved for discovery.
 */
export function middleware(request: NextRequest) {
  if (getPublicGrowingIdeas().length > 0) return NextResponse.next();
  return new NextResponse(null, { status: 404 });
}

export const config = {
  matcher: ["/observatory/growing", "/observatory/growing/:path*"],
};
