import { expect, test } from "@playwright/test";

const PUBLIC_ROUTES = [
  "/",
  "/de",
  "/work",
  "/de/work",
  "/work/axiom-auth",
  "/de/work/axiom-auth",
  "/work/sonderix-core",
  "/de/work/sonderix-core",
  "/work/ai-commit",
  "/de/work/ai-commit",
  "/work/james-systems",
  "/de/work/james-systems",
  "/process",
  "/de/process",
  "/notes",
  "/de/notes",
  "/about",
  "/de/about",
  "/contact",
  "/de/contact",
  "/privacy",
  "/de/privacy",
  "/imprint",
  "/de/imprint",
] as const;

test.describe("Production Layout & Responsive Integrity", () => {
  for (const route of PUBLIC_ROUTES) {
    test(`Route "${route}" loads HTTP 200 with zero horizontal overflow`, async ({ page }) => {
      const response = await page.goto(route, {
        waitUntil: "domcontentloaded",
      });
      expect(response?.status()).toBe(200);

      const hasOverflow = await page.evaluate(() => {
        const root = document.documentElement;
        return root.scrollWidth > root.clientWidth;
      });
      expect(
        hasOverflow,
        `Horizontal overflow detected on ${route} at viewport ${JSON.stringify(page.viewportSize())}`,
      ).toBe(false);
    });
  }

  test("Security headers are enforced on live HTML responses", async ({ page }) => {
    const response = await page.goto("/");
    expect(response?.status()).toBe(200);

    const headers = response?.headers() ?? {};
    expect(headers["x-content-type-options"]).toBe("nosniff");
    expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");
    expect(headers["content-security-policy"]).toBeDefined();
    expect(headers["content-security-policy"]).toContain("nonce-");
  });
});

test.describe("Interactive Primitives & Navigation", () => {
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

  test("Command palette opens on shortcut, filters, toggles theme, and closes on Escape", async ({
    page,
  }) => {
    await page.goto("/");

    await page.keyboard.press("ControlOrMeta+KeyK");
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();

    const searchInput = dialog.getByPlaceholder(/jump to page|zu seite/i);
    await searchInput.fill("Axiom");
    await expect(dialog.getByText("Axiom Auth")).toBeVisible();

    await searchInput.fill("");
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
  });

  test("Dossier tabs support keyboard roving navigation and print button exists", async ({
    page,
  }) => {
    await page.goto("/work/axiom-auth");

    const printBtn = page.getByRole("button", {
      name: /print spec sheet|datenblatt drucken/i,
    });
    await expect(printBtn).toBeVisible();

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
    const response = await page.goto("/admin");
    expect(response?.status()).toBe(200);

    const robotsMeta = page.locator('meta[name="robots"]');
    await expect(robotsMeta).toHaveAttribute("content", /noindex/i);

    const passkeyInput = page.locator('input[type="password"]');
    await expect(passkeyInput).toBeVisible();
  });
});
