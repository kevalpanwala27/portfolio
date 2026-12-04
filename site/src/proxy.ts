import { NextResponse, type NextRequest } from "next/server";
import { caseStudies } from "@/content/caseStudies";

// Runs only for /work/<slug>, before the page is rendered.
// A case page starts streaming its prerendered shell with a 200 before the slug is checked, so an address such as
// /work/typo would be a "soft 404". Checking the slug here gives it a real 404 status and the site's not-found page.
// (Next docs: app/api-reference/file-conventions/loading.md, "Status codes".)
// The list is built from the same data the pages are built from, so a new case study needs no second edit.
const known = new Set<string>(caseStudies.map((study) => `/work/${study.slug}`));

export const config = { matcher: "/work/:slug" };

export function proxy(request: NextRequest) {
  if (known.has(request.nextUrl.pathname.replace(/\/$/, ""))) return NextResponse.next();
  // No route has this address, so Next answers with app/not-found.tsx and status 404.
  return NextResponse.rewrite(new URL("/_no-such-page", request.url));
}
