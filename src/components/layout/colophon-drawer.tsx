"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useShellOverlays } from "@/components/providers/shell-overlays-provider";
import { Button } from "@/components/ui/button";
import type { BuildMeta } from "@/lib/build-meta";

interface ColophonDrawerProps {
  readonly meta: BuildMeta;
}

const ColophonDrawer = ({ meta }: ColophonDrawerProps) => {
  const t = useTranslations("common");
  const { colophonOpen, setColophonOpen } = useShellOverlays();

  return (
    <Dialog.Root open={colophonOpen} onOpenChange={setColophonOpen}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-ink/35 backdrop-blur-[2px]" />
        <Dialog.Content
          data-lenis-prevent
          className="fixed inset-y-0 right-0 z-50 flex w-[min(92vw,420px)] flex-col overflow-y-auto overscroll-y-contain border-l border-rule bg-surface p-6"
        >
          <div className="flex items-start justify-between gap-4 border-b border-rule pb-4">
            <div>
              <Dialog.Title className="text-base font-semibold text-ink">
                {t("colophon.title")}
              </Dialog.Title>
              <Dialog.Description className="mt-1 text-xs leading-relaxed text-ink-muted">
                {t("colophon.description")}
              </Dialog.Description>
            </div>
            <Dialog.Close asChild>
              <Button size="icon" variant="ghost" aria-label={t("colophon.close")}>
                <X className="h-4 w-4" aria-hidden="true" />
              </Button>
            </Dialog.Close>
          </div>

          <dl className="mt-5 grid grid-cols-2 gap-y-3 border-b border-rule pb-5 font-mono text-xs">
            <dt className="text-ink-muted">{t("colophon.commit")}</dt>
            <dd className="text-right text-ink tabular-nums">{meta.gitShortSha}</dd>
            <dt className="text-ink-muted">{t("colophon.builtAt")}</dt>
            <dd className="text-right text-ink tabular-nums">{meta.builtAt}</dd>
            <dt className="text-ink-muted">{t("colophon.landingBytes")}</dt>
            <dd className="text-right text-ink tabular-nums">
              {meta.landingJsBytes !== null ? `${meta.landingJsBytes} B` : "—"}
            </dd>
          </dl>

          {meta.isStub ? (
            <p className="mt-4 rounded-sm border border-rule bg-canvas-subtle p-3 text-xs leading-relaxed text-ink-body">
              {t("colophon.stubNote")}
            </p>
          ) : null}

          <section className="mt-6">
            <h3 className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink-muted">
              {t("colophon.stackHeading")}
            </h3>
            <ul className="mt-3 divide-y divide-rule-subtle border-y border-rule-subtle text-xs">
              {meta.stack.map((pkg) => (
                <li key={pkg.name} className="flex items-center justify-between py-2">
                  <span className="font-medium text-ink">{pkg.name}</span>
                  <span className="font-mono text-ink-muted tabular-nums">
                    {pkg.version} · {pkg.license}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-6">
            <h3 className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink-muted">
              {t("colophon.fontsHeading")}
            </h3>
            <ul className="mt-3 divide-y divide-rule-subtle border-y border-rule-subtle text-xs">
              {meta.fonts.map((font) => (
                <li key={font.name} className="flex items-center justify-between py-2">
                  <span className="text-ink">{font.name}</span>
                  <span className="font-mono text-ink-muted">{font.license}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-6 pt-2">
            <h3 className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink-muted">
              {t("colophon.honestyHeading")}
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-ink-body">
              {t("colophon.honestyBody")}
            </p>
          </section>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

export { ColophonDrawer };
