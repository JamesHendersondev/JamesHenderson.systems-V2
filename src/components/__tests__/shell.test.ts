import { afterEach, describe, expect, it, vi } from "vitest";
import { renderHighlightedCode } from "@/components/ui/code-block";
import { getSiteUrl } from "@/config/site";
import { getBuildMeta, parseBuildMeta } from "@/lib/build-meta";
import { cn } from "@/lib/cn";
import { isExternalHref, toSafeHref } from "@/lib/safe-href";
import { THEME_INIT_SCRIPT } from "@/lib/theme";

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("lib/theme", () => {
  it("defaults strictly to light without checking OS prefers-color-scheme", () => {
    expect(THEME_INIT_SCRIPT).not.toContain("prefers-color-scheme");
    expect(THEME_INIT_SCRIPT).toContain("s==='dark'||s==='light'?s:'light'");
  });
});

describe("lib/safe-href", () => {
  it("allows https, http, mailto, tel, and single-slash relative paths", () => {
    expect(toSafeHref("https://github.com/JamesHendersondev")).toBe(
      "https://github.com/JamesHendersondev",
    );
    expect(toSafeHref("mailto:contact@jameshendersondev.com")).toBe(
      "mailto:contact@jameshendersondev.com",
    );
    expect(toSafeHref("tel:+94112345678")).toBe("tel:+94112345678");
    expect(toSafeHref("/work/axiom-auth")).toBe("/work/axiom-auth");
    expect(isExternalHref("https://github.com/JamesHendersondev")).toBe(true);
    expect(isExternalHref("/work")).toBe(false);
  });

  it("rejects dangerous URI schemes and protocol-relative URLs", () => {
    expect(toSafeHref("javascript:alert(1)")).toBeNull();
    expect(toSafeHref("data:text/html,<script>alert(1)</script>")).toBeNull();
    expect(toSafeHref("vbscript:msgbox(1)")).toBeNull();
    expect(toSafeHref("//evil.example/phish")).toBeNull();
    expect(toSafeHref("   ")).toBeNull();
  });
});

describe("lib/build-meta", () => {
  it("validates generated build-meta.json (stub or real provenance) and rejects bad payloads", () => {
    const meta = getBuildMeta();
    if (meta.isStub) {
      expect(meta.landingJsBytes).toBeNull();
    } else {
      expect(typeof meta.landingJsBytes).toBe("number");
      expect(meta.landingJsBytes).toBeGreaterThanOrEqual(0);
    }

    expect(() =>
      parseBuildMeta({
        gitShortSha: "abc1234",
        builtAt: "not-a-date",
        landingJsBytes: -10,
        isStub: false,
        stack: [],
        fonts: [],
      }),
    ).toThrow();
  });
});

describe("lib/cn & config/site", () => {
  it("merges conflicting Tailwind classes cleanly", () => {
    expect(cn("px-2 py-1", "px-4")).toBe("py-1 px-4");
  });

  it("fails loudly in production if NEXT_PUBLIC_SITE_URL is unset or localhost", () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "");
    expect(() => getSiteUrl()).toThrow(/NEXT_PUBLIC_SITE_URL/);

    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "http://localhost:3000");
    expect(() => getSiteUrl()).toThrow(/https/);

    expect(getSiteUrl("https://example.invalid")?.origin).toBe("https://example.invalid");
  });
});

describe("components/ui/code-block", () => {
  it("highlights TypeScript using dual Shiki CSS variables without inline colors", async () => {
    const html = await renderHighlightedCode("const ok = true;", "typescript");
    expect(html).toContain("--shiki-light");
    expect(html).toContain("--shiki-dark");
    expect(html).toContain("shiki");
  });
});
