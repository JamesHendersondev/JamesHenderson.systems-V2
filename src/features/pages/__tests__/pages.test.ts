import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const REPO_ROOT = path.resolve(import.meta.dirname, "../../../..");
const PUBLIC_ROOT = path.join(REPO_ROOT, "public");

describe("phase 7 assets & legal copy", () => {
  it("resolves process, contact, privacy, empty-state, portrait, and 6 certificate assets", () => {
    const requiredAssets = [
      "images/james.webp",
      "images/plates/process-drafting-compass.webp",
      "images/plates/contact-correspondence-seal.webp",
      "images/plates/security-shield-prism.webp",
      "images/plates/empty-state-blueprint.webp",
      "images/certificates/Professional_Practice_in_Software_Development_E-Certificate.webp",
      "images/certificates/Server-side_Web_Programming_E-Certificate.webp",
      "images/certificates/Front-End_Web_Development_E-Certificate.webp",
      "images/certificates/Python_Programming_E-Certificate.webp",
      "images/certificates/Python_for_Beginners_E-Certificate.webp",
      "images/certificates/Web_Design_for_Beginners_E-Certificate.webp",
    ];

    for (const relPath of requiredAssets) {
      expect(existsSync(path.join(PUBLIC_ROOT, relPath)), `Missing asset: ${relPath}`).toBe(true);
    }
  });

  it("keeps pages.json free of localhost URLs across en and de", () => {
    const enRaw = readFileSync(path.join(REPO_ROOT, "messages/en/pages.json"), "utf8");
    const deRaw = readFileSync(path.join(REPO_ROOT, "messages/de/pages.json"), "utf8");
    expect(enRaw).not.toContain("localhost:3000");
    expect(deRaw).not.toContain("localhost:3000");
  });
});
