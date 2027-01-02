"use client";

import { useTranslations } from "next-intl";
import { BrandMark } from "@/components/layout/brand-mark";
import { useShellOverlays } from "@/components/providers/shell-overlays-provider";
import { ColomboClock } from "@/components/ui/colombo-clock";
import { siteConfig } from "@/config/site";
import { Link } from "@/i18n/navigation";
import { toSafeHref } from "@/lib/safe-href";

interface SiteFooterProps {
  readonly currentYear: number;
}

export const SiteFooter = ({ currentYear }: SiteFooterProps) => {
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
    <footer className="surface-dark mt-auto overflow-x-clip border-t border-rule bg-canvas text-ink">
      <div className="mx-auto max-w-7xl px-5 pt-14 pb-8 sm:px-8 lg:px-12 lg:pt-20">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[minmax(0,1.4fr)_repeat(3,minmax(0,0.8fr))]">
          <div className="space-y-3">
            <BrandMark />
            <p className="max-w-xs text-sm leading-relaxed text-ink-body">{t("footer.tagline")}</p>
            <p className="font-mono text-xs text-ink-muted">
              Colombo · <ColomboClock />
            </p>
          </div>

          <nav aria-label={t("footer.colPages")} className="space-y-3 text-sm">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink-muted">
              {t("footer.colPages")}
            </p>
            <ul className="space-y-2 text-ink-body">
              <li>
                <Link href="/work" className="transition-colors hover:text-ink">
                  {t("nav.work")}
                </Link>
              </li>
              <li>
                <Link href="/notes" className="transition-colors hover:text-ink">
                  {t("nav.notes")}
                </Link>
              </li>
              <li>
                <Link href="/about" className="transition-colors hover:text-ink">
                  {t("nav.about")}
                </Link>
              </li>
              <li>
                <Link href="/process" className="transition-colors hover:text-ink">
                  {t("footer.process")}
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label={t("footer.colLinks")} className="space-y-3 text-sm">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink-muted">
              {t("footer.colLinks")}
            </p>
            <ul className="space-y-2 text-ink-body">
              {externalLinks.map((item) =>
                item.href !== null ? (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      {...("download" in item && item.download ? { download: item.download } : {})}
                      className="transition-colors hover:text-ink"
                    >
                      {item.label} ↗
                    </a>
                  </li>
                ) : null,
              )}
              <li>
                <a href="/feed.xml" className="transition-colors hover:text-ink">
                  RSS ↗
                </a>
              </li>
              <li>
                <a href="/llms.txt" className="transition-colors hover:text-ink">
                  llms.txt ↗
                </a>
              </li>
            </ul>
          </nav>

          <nav aria-label={t("footer.colLegal")} className="space-y-3 text-sm">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink-muted">
              {t("footer.colLegal")}
            </p>
            <ul className="space-y-2 text-ink-body">
              <li>
                <Link href="/privacy" className="transition-colors hover:text-ink">
                  {t("footer.privacy")}
                </Link>
              </li>
              <li>
                <Link href="/imprint" className="transition-colors hover:text-ink">
                  {t("footer.imprint")}
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setCommandOpen(true)}
                  className="transition-colors hover:text-ink"
                >
                  {t("footer.commandIndex")}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setColophonOpen(true)}
                  className="transition-colors hover:text-ink"
                >
                  {t("footer.colophon")}
                </button>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-14 w-full overflow-hidden select-none" aria-hidden="true">
          <svg
            viewBox="0 0 1200 112"
            focusable="false"
            aria-hidden="true"
            className="block h-auto w-full"
          >
            <title>James Henderson</title>
            <text
              x="600"
              y="92"
              textAnchor="middle"
              fill="rgba(255, 255, 255, 0.045)"
              fontFamily="var(--font-sans)"
              fontWeight="600"
              fontSize="104"
              letterSpacing="-4"
            >
              JAMES HENDERSON
            </text>
          </svg>
        </div>

        <div className="mt-6 flex flex-col gap-2 border-t border-rule pt-6 font-mono text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <span>
            © {currentYear} {siteConfig.name} · {siteConfig.location}
          </span>
          <span>MIT · {siteConfig.timezoneDisplay}</span>
        </div>
      </div>
    </footer>
  );
};
