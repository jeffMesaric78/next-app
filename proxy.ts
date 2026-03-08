import { NextRequest, NextResponse } from "next/server";
import { parseHost } from "./lib/domain";

export function proxy(req: NextRequest) {
  const host = req.headers.get("host");

  const { subdomain, rootDomain, fullHost } = parseHost(host);

  //console.log("subdomain: " + subdomain);
  //console.log("rootDomain: " + rootDomain);
  //console.log("fullHost: " + fullHost);

  if (subdomain) {
    const url = req.nextUrl.clone();
    url.pathname = `/sites/${subdomain}${url.pathname}`;

    //console.log("url: " + url);

    return NextResponse.rewrite(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
