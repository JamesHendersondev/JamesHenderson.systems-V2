import "@/styles/globals.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getSiteUrl } from "@/config/site";

export const generateMetadata = (): Metadata => ({
  metadataBase: getSiteUrl() ?? new URL("https://jameshendersondev.com"),
  title: "404 — James Henderson",
});

const RootNotFound = () => (
  <html lang="en">
    <body className="bg-drafting-dots flex min-h-screen items-center justify-center px-5 py-20 text-ink">
      <main className="flex max-w-xl flex-col items-center rounded-2xl border border-rule bg-surface p-10 text-center">
        <div className="mb-6 aspect-4/3 w-56 overflow-hidden rounded-lg border border-rule bg-canvas-subtle">
          <Image
            src="/images/plates/empty-state-blueprint.webp"
            alt="Empty blueprint tray illustration"
            width={1152}
            height={864}
            sizes="224px"
            className="h-full w-full object-cover"
          />
        </div>
        <p className="font-mono text-xs text-ink-muted tabular-nums">404</p>
        <h1 className="mt-2 text-2xl font-medium text-ink">
          Page not found on this drafting sheet.
        </h1>
        <p className="mt-2 text-sm text-ink-body">
          Return home or browse the published case studies.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex min-h-10 items-center rounded-full border border-ink bg-ink px-5 text-sm font-medium text-canvas"
          >
            Back to home
          </Link>
          <Link
            href="/work"
            className="inline-flex min-h-10 items-center rounded-full border border-rule bg-surface px-5 text-sm font-medium text-ink"
          >
            View work
          </Link>
        </div>
      </main>
    </body>
  </html>
);

export default RootNotFound;
