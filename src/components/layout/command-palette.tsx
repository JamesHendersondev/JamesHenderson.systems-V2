"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { Command } from "cmdk";
import { Activity, ArrowUpRight, Code2, Copy, Info, Languages, Moon, Sun } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { useShellOverlays } from "@/components/providers/shell-overlays-provider";
import { featuredProjects } from "@/config/projects";
import { siteConfig } from "@/config/site";
import { usePathname, useRouter } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/routing";
import { applyDocumentTheme, readDocumentTheme, type ThemeMode } from "@/lib/theme";

const CommandPalette = () => {
  const t = useTranslations("common");
  const locale = useLocale() as AppLocale;
  const pathname = usePathname();
  const router = useRouter();
  const { commandOpen, setCommandOpen, setColophonOpen } = useShellOverlays();
  const [theme, setTheme] = useState<ThemeMode>("light");
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "error">("idle");
  const [pingStatus, setPingStatus] = useState<string | null>(null);

  useEffect(() => {
    if (commandOpen) {
      setTheme(readDocumentTheme());
      setCopyStatus("idle");
      setPingStatus(null);
    }
  }, [commandOpen]);

  const navigate = (href: string) => {
    setCommandOpen(false);
    router.push(href);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("error");
    }
  };

  const handleToggleTheme = () => {
    const next: ThemeMode = theme === "dark" ? "light" : "dark";
    applyDocumentTheme(next);
    setTheme(next);
    setCommandOpen(false);
  };

  const handleSwitchLocale = () => {
    const nextLocale: AppLocale = locale === "en" ? "de" : "en";
    setCommandOpen(false);
    router.replace(pathname, { locale: nextLocale });
  };

  const handleProbe = async () => {
    setPingStatus("Pinging...");
    const start = performance.now();
    try {
      const res = await fetch("/api/health?probe=live", { cache: "no-store" });
      const rtt = Math.round(performance.now() - start);
      setPingStatus(`${res.status} OK · ${rtt} ms`);
    } catch {
      setPingStatus("Probe failed");
    }
  };

  const itemClass =
    "flex cursor-pointer items-center justify-between gap-3 rounded-md px-3 py-2 text-sm text-ink transition-colors data-[selected=true]:bg-canvas-subtle data-[selected=true]:text-signal-text";

  return (
    <Dialog.Root open={commandOpen} onOpenChange={setCommandOpen}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs animate-in fade-in duration-150" />
        <Dialog.Content className="fixed top-[14vh] left-1/2 z-50 w-[min(92vw,620px)] -translate-x-1/2 overflow-hidden rounded-2xl border border-rule bg-surface/95 shadow-2xl backdrop-blur-2xl animate-in fade-in zoom-in-95 duration-150">
          <Dialog.Title className="sr-only">{t("command.title")}</Dialog.Title>
          <Dialog.Description className="sr-only">{t("command.description")}</Dialog.Description>
          <Command label={t("command.title")} className="flex flex-col">
            <Command.Input
              placeholder={t("command.placeholder")}
              className="w-full border-b border-rule bg-transparent px-4 py-3.5 text-base text-ink focus:outline-none sm:text-sm"
            />
            <Command.List
              data-lenis-prevent
              className="max-h-96 overflow-y-auto overscroll-y-contain p-2"
            >
              <Command.Empty className="px-3 py-8 text-center text-sm text-ink-muted">
                {t("command.empty")}
              </Command.Empty>

              <Command.Group
                heading="Developer & Diagnostics"
                className="px-2 py-1 font-mono text-xs text-ink-muted"
              >
                <Command.Item
                  value="ping probe latency edge health live"
                  onSelect={() => void handleProbe()}
                  className={itemClass}
                >
                  <span className="inline-flex items-center gap-2">
                    <Activity className="h-3.5 w-3.5 text-signal-text" aria-hidden="true" />
                    <span>Ping Edge Health</span>
                  </span>
                  <span className="font-mono text-xs text-signal-text">
                    {pingStatus ?? "Run probe"}
                  </span>
                </Command.Item>
                <Command.Item
                  value="colophon provenance sha build stack fonts"
                  onSelect={() => {
                    setCommandOpen(false);
                    setColophonOpen(true);
                  }}
                  className={itemClass}
                >
                  <span className="inline-flex items-center gap-2">
                    <Info className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t("footer.colophon")}</span>
                  </span>
                  <span className="font-mono text-xs text-ink-muted">Build provenance</span>
                </Command.Item>
                <Command.Item
                  value="github source repo code"
                  onSelect={() => {
                    window.open(siteConfig.links.github, "_blank", "noopener,noreferrer");
                    setCommandOpen(false);
                  }}
                  className={itemClass}
                >
                  <span className="inline-flex items-center gap-2">
                    <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>View GitHub Repositories</span>
                  </span>
                  <ArrowUpRight className="h-3 w-3 opacity-60" aria-hidden="true" />
                </Command.Item>
              </Command.Group>

              <Command.Group
                heading={t("command.groupPages")}
                className="mt-2 px-2 py-1 font-mono text-xs text-ink-muted"
              >
                {[
                  {
                    href: "/",
                    label: t("command.home"),
                    keywords: "start index home",
                  },
                  {
                    href: "/work",
                    label: t("command.work"),
                    keywords: "projects portfolio",
                  },
                  {
                    href: "/process",
                    label: t("command.process"),
                    keywords: "workflow faq",
                  },
                  {
                    href: "/notes",
                    label: t("command.notes"),
                    keywords: "blog essays redis",
                  },
                  {
                    href: "/about",
                    label: t("command.about"),
                    keywords: "bio certs cv",
                  },
                  {
                    href: "/contact",
                    label: t("command.contact"),
                    keywords: "email hire",
                  },
                  {
                    href: "/privacy",
                    label: t("command.privacy"),
                    keywords: "gdpr",
                  },
                  {
                    href: "/imprint",
                    label: t("command.imprint"),
                    keywords: "legal",
                  },
                ].map((page) => (
                  <Command.Item
                    key={page.href}
                    value={`${page.label} ${page.href} ${page.keywords}`}
                    onSelect={() => navigate(page.href)}
                    className={itemClass}
                  >
                    <span>{page.label}</span>
                    <span translate="no" className="font-mono text-xs text-ink-muted">
                      {page.href}
                    </span>
                  </Command.Item>
                ))}
              </Command.Group>

              <Command.Group
                heading={t("command.groupProjects")}
                className="mt-2 px-2 py-1 font-mono text-xs text-ink-muted"
              >
                {featuredProjects.map((project) => (
                  <Command.Item
                    key={project.slug}
                    value={`${project.name} ${project.stackSummary} redis postgres next`}
                    onSelect={() => navigate(`/work/${project.slug}`)}
                    className={itemClass}
                  >
                    <span translate="no">{project.name}</span>
                    <span translate="no" className="font-mono text-xs text-ink-muted">
                      /work/{project.slug}
                    </span>
                  </Command.Item>
                ))}
              </Command.Group>

              <Command.Group
                heading={t("command.groupActions")}
                className="mt-2 px-2 py-1 font-mono text-xs text-ink-muted"
              >
                <Command.Item
                  value={`${t("command.copyEmail")} mail email`}
                  onSelect={handleCopyEmail}
                  className={itemClass}
                >
                  <span className="inline-flex items-center gap-2">
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    {copyStatus === "copied"
                      ? t("command.emailCopied")
                      : copyStatus === "error"
                        ? t("command.copyFailed")
                        : t("command.copyEmail")}
                  </span>
                  <span translate="no" className="font-mono text-xs text-ink-muted">
                    {siteConfig.email}
                  </span>
                </Command.Item>
                <Command.Item
                  value={`${t("command.openResume")} cv lebenslauf pdf`}
                  onSelect={() => {
                    window.open(siteConfig.links.resumePdf, "_blank", "noopener,noreferrer");
                    setCommandOpen(false);
                  }}
                  className={itemClass}
                >
                  <span className="inline-flex items-center gap-2">
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    {t("command.openResume")}
                  </span>
                </Command.Item>
                <Command.Item
                  value="theme dark light blueprint"
                  onSelect={handleToggleTheme}
                  className={itemClass}
                >
                  <span className="inline-flex items-center gap-2">
                    {theme === "dark" ? (
                      <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    {theme === "dark"
                      ? t("command.toggleThemeLight")
                      : t("command.toggleThemeDark")}
                  </span>
                </Command.Item>
                <Command.Item
                  value="language sprache deutsch english"
                  onSelect={handleSwitchLocale}
                  className={itemClass}
                >
                  <span className="inline-flex items-center gap-2">
                    <Languages className="h-3.5 w-3.5" aria-hidden="true" />
                    {t("command.switchLocale")}
                  </span>
                  <span className="font-mono text-xs text-ink-muted">
                    {locale === "en" ? "Deutsch" : "English"}
                  </span>
                </Command.Item>
              </Command.Group>
            </Command.List>

            <div className="flex items-center justify-between border-t border-rule bg-canvas-subtle/60 px-4 py-2 font-mono text-[11px] text-ink-muted">
              <span>{t("command.legend")}</span>
              <span translate="no">Esc</span>
            </div>
          </Command>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

export { CommandPalette };
