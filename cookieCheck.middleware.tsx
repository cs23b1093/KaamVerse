import { NextRequest, NextResponse } from "next/server";

export function middleware(request: NextRequest) {
  const cookie = request.cookies.get("localhost");

  if (!cookie) {
    return NextResponse.redirect(new URL("/signin", request.url));
  }
  return NextResponse.next(); 
}

export const config = {
  matcher: ["/dashboard", "/projects/newproject", "/billing"],
};
