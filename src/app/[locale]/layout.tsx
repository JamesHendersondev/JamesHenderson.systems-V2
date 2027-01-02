import "lenis/dist/lenis.css";
import "@fontsource-variable/inter";
import "@fontsource-variable/jetbrains-mono";
import "@/styles/globals.css";
import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { ReactNode } from "react";
import { ColophonDrawer } from "@/components/layout/colophon-drawer";
import { CommandPalette } from "@/components/layout/command-palette";
import { GlobalContextMenu } from "@/components/layout/global-context-menu";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { MotionProvider } from "@/components/providers/motion-provider";
import { ShellOverlaysProvider } from "@/components/providers/shell-overlays-provider";
import { SmoothScrollProvider } from "@/components/providers/smooth-scroll-provider";
import { WebVitalsBeacon } from "@/components/providers/web-vitals-beacon";
import { CustomCursor } from "@/components/ui/custom-cursor";
import { getSiteUrl, siteConfig } from "@/config/site";
import { routing } from "@/i18n/routing";
import { getScopedMessages } from "@/i18n/scoped-messages";
import { getBuildMeta } from "@/lib/build-meta";
import { THEME_INIT_SCRIPT } from "@/lib/theme";

export const generateStaticParams = () => routing.locales.map((locale) => ({ locale }));

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f6f4" },
    { media: "(prefers-color-scheme: dark)", color: "#080c14" },
  ],
};

export const generateMetadata = async (): Promise<Metadata> => {
  const siteUrl = getSiteUrl();
  const fallbackUrl = new URL("https://jameshendersondev.com");
  const baseUrl = siteUrl ?? fallbackUrl;

  return {
    metadataBase: baseUrl,
    title: siteConfig.title,
    description: siteConfig.description,
    twitter: {
      card: "summary_large_image",
      title: siteConfig.title,
      description: siteConfig.description,
      images: [`${baseUrl.origin}/opengraph-image.png`],
    },
  };
};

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
  const isRscNavigation = headerStore.get("rsc") === "1";
  const nonce = headerStore.get("x-nonce") ?? undefined;
  const messages = await getScopedMessages(locale, ["common"]);
  const t = await getTranslations({ locale, namespace: "common" });
  const buildMeta = getBuildMeta();
  const currentYear = new Date().getFullYear();

  return (
    <html
      lang={locale}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className="h-full antialiased"
    >
      <head>
        {!isRscNavigation ? (
          <script
            suppressHydrationWarning
            {...(nonce !== undefined ? { nonce } : {})}
            // biome-ignore lint/security/noDangerouslySetInnerHtml: static constant theme bootstrapper with zero user input
            dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }}
          />
        ) : null}
      </head>
      <body className="bg-canvas flex min-h-full flex-col text-ink">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-canvas"
        >
          {t("skipToContent")}
        </a>
        <NextIntlClientProvider locale={locale} messages={messages}>
          <MotionProvider>
            <SmoothScrollProvider>
              <ShellOverlaysProvider>
                <GlobalContextMenu>
                  <div className="flex min-h-full flex-col">
                    <CustomCursor />
                    <SiteHeader />
                    <main id="main-content" className="flex-1">
                      {children}
                    </main>
                    <SiteFooter currentYear={currentYear} />
                    <CommandPalette />
                    <ColophonDrawer meta={buildMeta} />
                    <WebVitalsBeacon />
                  </div>
                </GlobalContextMenu>
              </ShellOverlaysProvider>
            </SmoothScrollProvider>
          </MotionProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
};

export default LocaleLayout;
