"use client";

import { useTranslations } from "next-intl";
import { useShellOverlays } from "@/components/providers/shell-overlays-provider";
import { siteConfig } from "@/config/site";
import { Link } from "@/i18n/navigation";
import { toSafeHref } from "@/lib/safe-href";

interface SiteFooterProps {
  readonly currentYear: number;
}

const SiteFooter = ({ currentYear }: SiteFooterProps) => {
  const t = useTranslations("common");
  const { setCommandOpen, setColophonOpen } = useShellOverlays();

  const externalLinks = [
    {
      href: toSafeHref(siteConfig.links.resumePdf),
      label: t("footer.resume"),
      download: "James_Henderson_Resume.pdf",
    },
    { href: toSafeHref(siteConfig.links.github), label: t("footer.github") },
    {
      href: toSafeHref(siteConfig.links.linkedin),
      label: t("footer.linkedin"),
    },
  ] as const;

  return (
    <footer className="mt-auto border-t border-rule bg-canvas">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-8 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-16">
        <p className="font-mono text-xs text-ink-muted tabular-nums">
          {siteConfig.name} · {currentYear} · {siteConfig.timezoneDisplay}
        </p>

        <nav
          aria-label={t("footer.label")}
          className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-ink-body"
        >
          <Link
            href="/process"
            className="inline-flex min-h-7 items-center transition-colors hover:text-ink"
          >
            {t("footer.process")}
          </Link>
          {externalLinks.map((item) =>
            item.href !== null ? (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                {...("download" in item && item.download ? { download: item.download } : {})}
                className="inline-flex min-h-7 items-center transition-colors hover:text-ink"
              >
                {item.label} ↗
              </a>
            ) : null,
          )}
          <Link
            href="/privacy"
            className="inline-flex min-h-7 items-center transition-colors hover:text-ink"
          >
            {t("footer.privacy")}
          </Link>
          <Link
            href="/imprint"
            className="inline-flex min-h-7 items-center transition-colors hover:text-ink"
          >
            {t("footer.imprint")}
          </Link>
        </nav>

        <div className="flex items-center gap-4 font-mono text-xs text-ink-muted">
          <button
            type="button"
            onClick={() => setCommandOpen(true)}
            className="inline-flex min-h-7 items-center rounded-xs transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
          >
            {t("footer.commandIndex")}
          </button>
          <button
            type="button"
            onClick={() => setColophonOpen(true)}
            className="inline-flex min-h-7 items-center rounded-xs transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
          >
            {t("footer.colophon")}
          </button>
        </div>
      </div>
    </footer>
  );
};

export { SiteFooter };
