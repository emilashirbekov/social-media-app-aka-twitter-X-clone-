import { type NextRequest, NextResponse } from "next/server";
import { EnumTokens } from "./shared/api/token-service";

export default function middleware(request: NextRequest) {
  const refreshToken = request.cookies.get(EnumTokens.REFRESH_TOKEN)?.value;
  const accessToken = request.cookies.get(EnumTokens.ACCESS_TOKEN)?.value;

  const { url } = request;

  const isAuthPage = url.includes("/auth");

  if (isAuthPage) {
    if (refreshToken && accessToken) {
      return NextResponse.redirect(new URL("/feed", url));
    }

    return NextResponse.next();
  }

  if (refreshToken === undefined) {
    return NextResponse.redirect(new URL("/auth/signIn", url));
  }
}

export const config = {
  matcher: ["/auth/:path*", "/feed"],
};
