"use client";

import * as ContextMenu from "@radix-ui/react-context-menu";
import {
  ArrowUpRight,
  BookOpen,
  Briefcase,
  Code2,
  Copy,
  FileDown,
  FileText,
  Home,
  Languages,
  Mail,
  Moon,
  Sun,
  User,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import type { ReactNode } from "react";
import { useShellOverlays } from "@/components/providers/shell-overlays-provider";
import { siteConfig } from "@/config/site";
import { usePathname, useRouter } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/routing";
import { applyDocumentTheme, readDocumentTheme, type ThemeMode } from "@/lib/theme";

interface GlobalContextMenuProps {
  readonly children: ReactNode;
}

export const GlobalContextMenu = ({ children }: GlobalContextMenuProps) => {
  const t = useTranslations("common");
  const locale = useLocale() as AppLocale;
  const pathname = usePathname();
  const router = useRouter();
  const { setCommandOpen, setColophonOpen } = useShellOverlays();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
    } catch {
      // Fallback
    }
  };

  const handleToggleTheme = () => {
    const current = readDocumentTheme();
    const next: ThemeMode = current === "dark" ? "light" : "dark";
    applyDocumentTheme(next);
  };

  const handleSwitchLocale = () => {
    const nextLocale: AppLocale = locale === "en" ? "de" : "en";
    router.replace(pathname, { locale: nextLocale });
  };

  const itemClass =
    "flex cursor-pointer items-center justify-between gap-2.5 rounded-md px-2.5 py-1.5 text-xs text-ink outline-none select-none transition-colors data-[highlighted]:bg-signal data-[highlighted]:text-white";

  return (
    <ContextMenu.Root modal={false}>
      <ContextMenu.Trigger asChild>{children}</ContextMenu.Trigger>
      <ContextMenu.Portal>
        <ContextMenu.Content className="z-50 min-w-52 overflow-hidden rounded-xl border border-rule bg-surface/95 p-1.5 text-ink shadow-2xl backdrop-blur-xl animate-in fade-in zoom-in-95 duration-100">
          <ContextMenu.Label className="px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-ink-muted">
            Navigation
          </ContextMenu.Label>

          <ContextMenu.Item className={itemClass} onSelect={() => router.push("/")}>
            <span className="flex items-center gap-2">
              <Home className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t("command.home")}</span>
            </span>
          </ContextMenu.Item>

          <ContextMenu.Item className={itemClass} onSelect={() => router.push("/work")}>
            <span className="flex items-center gap-2">
              <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t("nav.work")}</span>
            </span>
          </ContextMenu.Item>

          <ContextMenu.Item className={itemClass} onSelect={() => router.push("/notes")}>
            <span className="flex items-center gap-2">
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t("nav.notes")}</span>
            </span>
          </ContextMenu.Item>

          <ContextMenu.Item className={itemClass} onSelect={() => router.push("/about")}>
            <span className="flex items-center gap-2">
              <User className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t("nav.about")}</span>
            </span>
          </ContextMenu.Item>

          <ContextMenu.Item className={itemClass} onSelect={() => router.push("/contact")}>
            <span className="flex items-center gap-2">
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t("nav.contact")}</span>
            </span>
          </ContextMenu.Item>

          <ContextMenu.Separator className="my-1.5 h-px bg-rule" />

          <ContextMenu.Label className="px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-ink-muted">
            Quick Actions
          </ContextMenu.Label>

          <ContextMenu.Item className={itemClass} onSelect={() => void handleCopyEmail()}>
            <span className="flex items-center gap-2">
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t("command.copyEmail")}</span>
            </span>
          </ContextMenu.Item>

          <ContextMenu.Item
            className={itemClass}
            onSelect={() => window.open(siteConfig.links.resumePdf, "_blank")}
          >
            <span className="flex items-center gap-2">
              <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t("nav.resume")}</span>
            </span>
            <ArrowUpRight className="h-3 w-3 opacity-60" aria-hidden="true" />
          </ContextMenu.Item>

          <ContextMenu.Item className={itemClass} onSelect={() => setCommandOpen(true)}>
            <span className="flex items-center gap-2">
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t("command.title")}</span>
            </span>
            <kbd className="font-mono text-[10px] opacity-70">⌘K</kbd>
          </ContextMenu.Item>

          <ContextMenu.Separator className="my-1.5 h-px bg-rule" />

          <ContextMenu.Item className={itemClass} onSelect={handleToggleTheme}>
            <span className="flex items-center gap-2">
              {readDocumentTheme() === "dark" ? (
                <Sun className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Moon className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>
                {readDocumentTheme() === "dark"
                  ? t("command.toggleThemeLight")
                  : t("command.toggleThemeDark")}
              </span>
            </span>
          </ContextMenu.Item>

          <ContextMenu.Item className={itemClass} onSelect={handleSwitchLocale}>
            <span className="flex items-center gap-2">
              <Languages className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t("command.switchLocale")}</span>
            </span>
            <span className="font-mono text-[10px] opacity-70">
              {locale === "en" ? "DE" : "EN"}
            </span>
          </ContextMenu.Item>

          <ContextMenu.Separator className="my-1.5 h-px bg-rule" />

          <ContextMenu.Item
            className={itemClass}
            onSelect={() => window.open(siteConfig.links.github, "_blank")}
          >
            <span className="flex items-center gap-2">
              <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Source on GitHub</span>
            </span>
            <ArrowUpRight className="h-3 w-3 opacity-60" aria-hidden="true" />
          </ContextMenu.Item>

          <ContextMenu.Item className={itemClass} onSelect={() => setColophonOpen(true)}>
            <span className="flex items-center gap-2">
              <span className="font-mono text-xs">ℹ</span>
              <span>{t("footer.colophon")}</span>
            </span>
          </ContextMenu.Item>
        </ContextMenu.Content>
      </ContextMenu.Portal>
    </ContextMenu.Root>
  );
};
