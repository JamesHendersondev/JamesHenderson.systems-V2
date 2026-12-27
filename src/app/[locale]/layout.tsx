import "@fontsource-variable/inter";
import "@fontsource-variable/jetbrains-mono";
import "@/styles/globals.css";
import type { Metadata } from "next";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { ReactNode } from "react";
import { ColophonDrawer } from "@/components/layout/colophon-drawer";
import { CommandPalette } from "@/components/layout/command-palette";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { MotionProvider } from "@/components/providers/motion-provider";
import { ShellOverlaysProvider } from "@/components/providers/shell-overlays-provider";
import { getSiteUrl, siteConfig } from "@/config/site";
import { routing } from "@/i18n/routing";
import { getScopedMessages } from "@/i18n/scoped-messages";
import { getBuildMeta } from "@/lib/build-meta";
import { THEME_INIT_SCRIPT } from "@/lib/theme";

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  ...(siteUrl !== null ? { metadataBase: siteUrl } : {}),
  title: siteConfig.title,
  description: siteConfig.description,
};

export const generateStaticParams = () => routing.locales.map((locale) => ({ locale }));

interface LocaleLayoutProps {
  readonly children: ReactNode;
  readonly params: Promise<{ readonly locale: string }>;
}

const LocaleLayout = async ({ children, params }: LocaleLayoutProps) => {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const headerStore = await headers();
  const nonce = headerStore.get("x-nonce") ?? undefined;
  const messages = await getScopedMessages(locale, ["common"]);
  const t = await getTranslations({ locale, namespace: "common" });
  const buildMeta = getBuildMeta();
  const currentYear = new Date().getFullYear();

  return (
    <html lang={locale} suppressHydrationWarning className="h-full antialiased">
      <head>
        <script
          {...(nonce !== undefined ? { nonce } : {})}
          // biome-ignore lint/security/noDangerouslySetInnerHtml: static constant theme bootstrapper with zero user input
          dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }}
        />
      </head>
      <body className="bg-drafting-dots flex min-h-full flex-col text-ink">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-sm focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-canvas"
        >
          {t("skipToContent")}
        </a>
        <NextIntlClientProvider locale={locale} messages={messages}>
          <MotionProvider>
            <ShellOverlaysProvider>
              <SiteHeader />
              <main id="main-content" className="flex-1">
                {children}
              </main>
              <SiteFooter currentYear={currentYear} />
              <CommandPalette />
              <ColophonDrawer meta={buildMeta} />
            </ShellOverlaysProvider>
          </MotionProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
};

export default LocaleLayout;
