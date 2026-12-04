import { NextRequest } from "next/server";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { caseStudies } from "@/content/caseStudies";
import { proxy } from "@/proxy";

// Where the site says it is served, and which /work/<slug> addresses it answers.

describe("site address", () => {
  beforeEach(() => {
    vi.resetModules();
  });

  const load = async () => (await import("@/lib/site")).siteUrl;

  it("uses NEXT_PUBLIC_SITE_URL when it is set, without a slash at the end", async () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://example.com/");
    vi.stubEnv("VERCEL_PROJECT_PRODUCTION_URL", "made-up.vercel.app");
    expect(await load()).toBe("https://example.com");
  });

  it("else uses the host's production address, with https in front", async () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "");
    vi.stubEnv("VERCEL_PROJECT_PRODUCTION_URL", "made-up.vercel.app");
    expect(await load()).toBe("https://made-up.vercel.app");
  });

  it("else falls back to localhost", async () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "");
    vi.stubEnv("VERCEL_PROJECT_PRODUCTION_URL", "");
    expect(await load()).toBe("http://localhost:3000");
  });
});

describe("proxy for /work/<slug>", () => {
  const answer = (path: string) => proxy(new NextRequest(`http://localhost:3000${path}`));

  it("lets every case study through, and its list is the case-study data itself", () => {
    expect(caseStudies).toHaveLength(7);
    for (const study of caseStudies) {
      const response = answer(`/work/${study.slug}`);
      expect(response.headers.get("x-middleware-next"), study.slug).toBe("1");
      expect(response.headers.get("x-middleware-rewrite"), study.slug).toBeNull();
    }
  });

  it("sends an unknown slug to the not-found page", () => {
    for (const path of ["/work/x", "/work/typo", `/work/${caseStudies[0].slug}x`]) {
      const response = answer(path);
      expect(response.headers.get("x-middleware-next"), path).toBeNull();
      expect(response.headers.get("x-middleware-rewrite"), path).toBe("http://localhost:3000/_no-such-page");
    }
  });
});
