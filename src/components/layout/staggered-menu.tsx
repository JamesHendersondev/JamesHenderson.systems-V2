"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { gsap } from "gsap";
import { ArrowUpRight, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useLayoutEffect, useRef } from "react";
import { BrandMark } from "@/components/layout/brand-mark";
import { ColomboClock } from "@/components/ui/colombo-clock";
import { siteConfig } from "@/config/site";
import { Link, usePathname } from "@/i18n/navigation";

export interface StaggeredMenuProps {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
}

export const StaggeredMenu = ({ open, onOpenChange }: StaggeredMenuProps) => {
  const t = useTranslations("common");
  const pathname = usePathname();

  const containerRef = useRef<HTMLDivElement | null>(null);
  const preLayer1Ref = useRef<HTMLDivElement | null>(null);
  const preLayer2Ref = useRef<HTMLDivElement | null>(null);
  const panelRef = useRef<HTMLElement | null>(null);
  const openTlRef = useRef<gsap.core.Timeline | null>(null);

  const menuItems = [
    { num: "01", href: "/", label: t("command.home") },
    { num: "02", href: "/work", label: t("nav.work") },
    { num: "03", href: "/process", label: t("nav.process") },
    { num: "04", href: "/notes", label: t("nav.notes") },
    { num: "05", href: "/about", label: t("nav.about") },
    { num: "06", href: "/contact", label: t("nav.contact") },
  ] as const;

  const socialLinks = [
    { label: "GitHub", href: siteConfig.links.github },
    { label: "LinkedIn", href: siteConfig.links.linkedin },
    { label: "Resume (PDF)", href: siteConfig.links.resumePdf, download: true },
    { label: siteConfig.email, href: `mailto:${siteConfig.email}` },
  ] as const;

  useLayoutEffect(() => {
    if (!open) return;

    const ctx = gsap.context(() => {
      const panel = panelRef.current;
      const layer1 = preLayer1Ref.current;
      const layer2 = preLayer2Ref.current;
      if (!panel || !layer1 || !layer2) return;

      const itemLabels = panel.querySelectorAll(".sm-item-label");
      const numbers = panel.querySelectorAll(".sm-item-num");
      const footerEl = panel.querySelector(".sm-footer");

      gsap.set([layer1, layer2, panel], { xPercent: 100 });
      gsap.set(itemLabels, { yPercent: 130, rotate: 8 });
      gsap.set(numbers, { opacity: 0 });
      if (footerEl) gsap.set(footerEl, { opacity: 0, y: 15 });

      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

      tl.to(layer1, { xPercent: 0, duration: 0.45 }, 0)
        .to(layer2, { xPercent: 0, duration: 0.5 }, 0.06)
        .to(panel, { xPercent: 0, duration: 0.6 }, 0.12)
        .to(itemLabels, { yPercent: 0, rotate: 0, duration: 0.75, stagger: 0.06 }, 0.26)
        .to(numbers, { opacity: 1, duration: 0.4, stagger: 0.05 }, 0.3);

      if (footerEl) {
        tl.to(footerEl, { opacity: 1, y: 0, duration: 0.45 }, 0.42);
      }

      openTlRef.current = tl;
    }, containerRef);

    return () => ctx.revert();
  }, [open]);

  const handleClose = () => {
    const panel = panelRef.current;
    const layer1 = preLayer1Ref.current;
    const layer2 = preLayer2Ref.current;

    if (!panel || !layer1 || !layer2) {
      onOpenChange(false);
      return;
    }

    gsap.to([panel, layer2, layer1], {
      xPercent: 100,
      duration: 0.35,
      ease: "power3.in",
      stagger: 0.03,
      onComplete: () => {
        onOpenChange(false);
      },
    });
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) {
        handleClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  });

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      {open ? (
        <Dialog.Portal forceMount>
          <Dialog.Overlay
            onClick={handleClose}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200"
          />

          <div
            ref={containerRef}
            data-lenis-prevent
            className="pointer-events-none fixed inset-y-0 right-0 z-50 flex h-full w-full max-w-lg select-none"
          >
            <div
              ref={preLayer1Ref}
              aria-hidden="true"
              className="absolute inset-y-0 right-0 z-1 h-full w-full bg-[#1e293b]"
            />
            <div
              ref={preLayer2Ref}
              aria-hidden="true"
              className="absolute inset-y-0 right-0 z-2 h-full w-full bg-signal"
            />

            <aside
              ref={panelRef}
              aria-label="Navigation panel"
              className="pointer-events-auto relative z-10 flex h-full w-full flex-col justify-between border-l border-rule bg-canvas p-6 sm:p-10 shadow-2xl"
            >
              <Dialog.Title className="sr-only">Mobile Navigation Menu</Dialog.Title>
              <Dialog.Description className="sr-only">
                Full-screen staggered navigation menu
              </Dialog.Description>

              <div className="flex items-center justify-between border-b border-rule pb-5">
                <BrandMark />
                <button
                  type="button"
                  onClick={handleClose}
                  aria-label="Close menu"
                  className="pressable flex h-9 w-9 items-center justify-center rounded-full border border-rule bg-surface text-ink hover:border-ink/40"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="Menu links" className="my-auto py-6">
                <ul className="flex flex-col gap-2.5">
                  {menuItems.map((item) => {
                    const isActive =
                      pathname === item.href ||
                      (item.href !== "/" && pathname.startsWith(item.href));
                    return (
                      <li key={item.href} className="overflow-hidden">
                        <Link
                          href={item.href}
                          onClick={() => {
                            onOpenChange(false);
                          }}
                          className="group flex items-baseline justify-between py-1 transition-colors hover:text-signal"
                        >
                          <span className="flex items-baseline gap-4">
                            <span className="sm-item-num font-mono text-xs font-semibold uppercase tracking-[0.08em] text-ink-muted">
                              {item.num}
                            </span>
                            <span className="sm-item-label inline-block origin-bottom-left text-3xl font-medium tracking-tight uppercase sm:text-4xl text-ink group-hover:text-signal">
                              {item.label}
                            </span>
                          </span>
                          {isActive ? (
                            <span className="h-2 w-2 rounded-full bg-signal" aria-hidden="true" />
                          ) : (
                            <ArrowUpRight
                              className="h-4 w-4 opacity-0 transition-opacity duration-150 group-hover:opacity-100 text-signal"
                              aria-hidden="true"
                            />
                          )}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              <div className="sm-footer space-y-4 border-t border-rule pt-5">
                <div className="flex items-center justify-between font-mono text-xs text-ink-muted">
                  <span>Colombo, Sri Lanka</span>
                  <ColomboClock />
                </div>

                <ul className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
                  {socialLinks.map((s) => (
                    <li key={s.label}>
                      <a
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        {...("download" in s && s.download
                          ? { download: "James_Henderson_Resume.pdf" }
                          : {})}
                        className="inline-flex items-center gap-1 font-mono text-ink-muted transition-colors hover:text-ink hover:underline"
                      >
                        <span>{s.label}</span>
                        <ArrowUpRight className="h-3 w-3 opacity-60" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </Dialog.Portal>
      ) : null}
    </Dialog.Root>
  );
};
