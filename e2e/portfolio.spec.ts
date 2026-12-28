import { expect, type Page, test } from "@playwright/test";

const VIEWPORTS = [
  { width: 1440, height: 900 },
  { width: 1024, height: 768 },
  { width: 768, height: 1024 },
  { width: 390, height: 844 },
  { width: 360, height: 800 },
] as const;

const EN_CORE_ROUTES = [
  "/",
  "/work",
  "/process",
  "/notes",
  "/about",
  "/contact",
  "/privacy",
  "/imprint",
] as const;

const DE_CORE_ROUTES = [
  "/de",
  "/de/work",
  "/de/process",
  "/de/notes",
  "/de/about",
  "/de/contact",
  "/de/privacy",
  "/de/imprint",
] as const;

const CASE_STUDY_ROUTES = [
  "/work/axiom-auth",
  "/de/work/axiom-auth",
  "/work/sonderix-core",
  "/de/work/sonderix-core",
  "/work/ai-commit",
  "/de/work/ai-commit",
  "/work/james-systems",
  "/de/work/james-systems",
] as const;

const assertRoutesAcrossViewports = async (page: Page, routes: readonly string[]) => {
  for (const route of routes) {
    const response = await page.goto(route, { waitUntil: "load" });
    expect(response?.status(), `Expected 200 on ${route}`).toBe(200);

    for (const vp of VIEWPORTS) {
      await page.setViewportSize(vp);
      const hasOverflow = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
      );
      expect(hasOverflow, `Horizontal overflow on ${route} at ${vp.width}x${vp.height}`).toBe(
        false,
      );
    }
  }
};

test.describe("Production Layout & Responsive Integrity", () => {
  test("EN core routes load 200 with zero horizontal overflow across 360-1440px", async ({
    page,
  }) => {
    test.setTimeout(60_000);
    await assertRoutesAcrossViewports(page, EN_CORE_ROUTES);
  });

  test("DE core routes load 200 with zero horizontal overflow across 360-1440px", async ({
    page,
  }) => {
    test.setTimeout(60_000);
    await assertRoutesAcrossViewports(page, DE_CORE_ROUTES);
  });

  test("EN/DE case study routes load 200 with zero horizontal overflow across 360-1440px", async ({
    page,
  }) => {
    test.setTimeout(60_000);
    await assertRoutesAcrossViewports(page, CASE_STUDY_ROUTES);
  });

  test("Security headers are enforced on live HTML responses", async ({ page }) => {
    const response = await page.goto("/");
    expect(response?.status()).toBe(200);

    const headers = response?.headers() ?? {};
    expect(headers["x-content-type-options"]).toBe("nosniff");
    expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");
    expect(headers["content-security-policy"]).toContain("nonce-");
  });

  test("Resume PDF endpoint returns HTTP 200 application/pdf", async ({ page }) => {
    await page.goto("/", { waitUntil: "domcontentloaded" });
    const pdf = await page.evaluate(async () => {
      const res = await fetch("/James_Henderson_Resume.pdf");
      return {
        status: res.status,
        contentType: res.headers.get("content-type") ?? "",
      };
    });
    expect(pdf.status).toBe(200);
    expect(pdf.contentType).toContain("application/pdf");
  });

  test("SEO endpoints, Open Graph, Twitter Card, favicon, and custom 404 respond properly", async ({
    page,
  }) => {
    await page.goto("/", { waitUntil: "domcontentloaded" });

    const seo = await page.evaluate(async () => {
      const [robots, sitemap, favicon, notFound] = await Promise.all([
        fetch("/robots.txt"),
        fetch("/sitemap.xml"),
        fetch("/favicon.ico"),
        fetch("/this-route-should-return-404"),
      ]);
      return {
        robotsStatus: robots.status,
        sitemapStatus: sitemap.status,
        sitemapXml: await sitemap.text(),
        faviconStatus: favicon.status,
        notFoundStatus: notFound.status,
      };
    });

    expect(seo.robotsStatus).toBe(200);
    expect(seo.sitemapStatus).toBe(200);
    expect(seo.sitemapXml).toContain("/work/james-systems");
    expect(seo.sitemapXml).not.toContain("james-systems-v2");
    expect(seo.faviconStatus).toBe(200);
    expect(seo.notFoundStatus).toBe(404);

    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
      "content",
      /\/opengraph-image\.png/,
    );
    await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute(
      "content",
      "summary_large_image",
    );
  });

  test("Legacy /work/james-systems-v2 redirects permanently to unified /work/james-systems", async ({
    page,
  }) => {
    await page.goto("/work/james-systems-v2");
    await expect(page).toHaveURL(/\/work\/james-systems$/);
  });
});

test.describe("Interactive Primitives & Navigation", () => {
  test("Default theme is light even when OS prefers dark mode, and toggle switches to dark", async ({
    page,
  }) => {
    await page.emulateMedia({ colorScheme: "dark" });
    await page.goto("/", { waitUntil: "load" });
    await page.waitForLoadState("networkidle");
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");

    const toggle = page.getByRole("button", {
      name: /switch to dark|zum dunklen blueprint-design/i,
    });
    await expect(toggle).toBeVisible();
    await toggle.click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  });

  test("Locale switch preserves current route path", async ({ page }) => {
    await page.goto("/work");
    await expect(page).toHaveURL(/\/work$/);

    const switcher = page.getByRole("button", {
      name: /sprache wechseln|switch language/i,
    });
    await expect(switcher).toBeVisible();
    await switcher.click();

    await expect(page).toHaveURL(/\/de\/work$/);
  });

  test("Command palette opens on Ctrl+K, visible header button, and closes on Escape", async ({
    page,
  }) => {
    await page.goto("/");

    await page.keyboard.press("Control+KeyK");
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();

    const searchInput = dialog.getByPlaceholder(/jump to page|zu einer seite/i);
    await searchInput.fill("Axiom");
    await expect(dialog.getByText("Axiom Auth")).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();

    const headerIndexBtn = page.getByRole("button", {
      name: /open command index|befehlspalette öffnen/i,
    });
    await expect(headerIndexBtn).toBeVisible();
    await headerIndexBtn.click();
    await expect(dialog).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
  });

  test("Dossier tabs support keyboard roving navigation and print button exists", async ({
    page,
  }) => {
    await page.goto("/work/axiom-auth");

    await expect(
      page.getByRole("button", {
        name: /print spec sheet|datenblatt drucken/i,
      }),
    ).toBeVisible();

    const overviewTab = page.getByRole("tab", { name: /overview|überblick/i });
    const archTab = page.getByRole("tab", {
      name: /architecture|architektur/i,
    });

    await expect(overviewTab).toHaveAttribute("aria-selected", "true");
    await overviewTab.focus();
    await page.keyboard.press("ArrowRight");
    await expect(archTab).toHaveAttribute("aria-selected", "true");
  });

  test("Inquiry form rejects invalid submissions and shows validation state", async ({ page }) => {
    await page.goto("/contact");

    const submitBtn = page.getByRole("button", {
      name: /send message|nachricht senden/i,
    });
    await expect(submitBtn).toBeVisible();

    await submitBtn.click();
    await expect(page.locator("#err-name, #err-email, #err-message").first()).toBeVisible();
  });

  test("Admin route requires authentication and emits noindex meta", async ({ page }) => {
    const response = await page.goto("/admin", { waitUntil: "load" });
    expect(response?.status()).toBe(200);

    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/i);
    await expect(page.locator('input[type="password"]')).toBeVisible({
      timeout: 15_000,
    });
  });
});
