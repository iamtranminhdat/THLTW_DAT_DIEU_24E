import { NextResponse } from "next/server";

export async function proxy(request) {
  if (request.nextUrl.pathname === "/admin/login") return NextResponse.next();

  const cookieToken = request.cookies.get("auth_token")?.value;
  let token = cookieToken;
  if (cookieToken) {
    try {
      token = decodeURIComponent(cookieToken);
    } catch {
      token = cookieToken;
    }
  }
  const loginUrl = new URL("/admin/login", request.url);
  loginUrl.searchParams.set("next", `${request.nextUrl.pathname}${request.nextUrl.search}`);

  if (!token) return NextResponse.redirect(loginUrl);

  try {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL;
    const response = await fetch(`${apiUrl}/user`, {
      headers: { Accept: "application/json", Authorization: `Bearer ${token}` },
      cache: "no-store",
    });

    if (!response.ok) {
      const redirect = NextResponse.redirect(loginUrl);
      redirect.cookies.delete("auth_token");
      return redirect;
    }

    const user = await response.json();
    if (user.role !== "admin") return NextResponse.redirect(new URL("/admin/login", request.url));
  } catch {
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = { matcher: ["/admin", "/admin/:path*"] };
