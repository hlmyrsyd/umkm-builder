import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
    const url = req.nextUrl.clone();
    const host = req.headers.get("host") || "";

    console.log("🔍 Middleware Debug:");
    console.log("  - Full host:", host);
    console.log("  - Original pathname:", url.pathname);
    console.log("  - Original URL:", req.url);

    // Remove port number if any
    const hostname = host.split(":")[0];
    console.log("  - Hostname (no port):", hostname);

    // Check if it's a subdomain (contains a dot before localhost)
    // e.g., bakso-enak.localhost has a dot, but localhost doesn't
    const parts = hostname.split(".");
    console.log("  - Hostname parts:", parts);

    let subdomain = null;

    // If hostname has more than 1 part and ends with localhost
    if (parts.length >= 2 && parts[parts.length - 1] === "localhost") {
        // Get everything except the last part (localhost)
        subdomain = parts.slice(0, -1).join(".");
        console.log("  - Extracted subdomain:", subdomain);
    }

    // If no subdomain or www, show main landing page
    if (!subdomain || subdomain === "www") {
        console.log("  ✅ No subdomain - showing landing page");
        return NextResponse.next();
    }

    // Prevent infinite loops - don't rewrite if already in /sites/
    if (url.pathname.startsWith("/sites/")) {
        console.log("  ⚠️ Already in /sites/ - preventing loop");
        return NextResponse.next();
    }

    // Rewrite to tenant page
    const newPathname = `/sites/${subdomain}${url.pathname}`;
    console.log("  🔄 Rewriting to:", newPathname);
    
    url.pathname = newPathname;
    return NextResponse.rewrite(url);
}

export const config = {
    matcher: [
        /*
         * Match all request paths except:
         * - _next/static (static files)
         * - _next/image (image optimization files)
         * - favicon.ico (favicon file)
         * - public folder
         */
        "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
    ],
};