"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { ArrowUpRight } from "lucide-react";
import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { useTranslations } from "next-intl";
import { BrandMark } from "@/components/layout/brand-mark";
import { ColomboClock } from "@/components/ui/colombo-clock";
import { siteConfig } from "@/config/site";
import { Link, usePathname } from "@/i18n/navigation";

export interface StaggeredMenuProps {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
}

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export const StaggeredMenu = ({ open, onOpenChange }: StaggeredMenuProps) => {
  const t = useTranslations("common");
  const pathname = usePathname();
  const prefersReduced = Boolean(useReducedMotion());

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

  const handleNavigate = () => {
    onOpenChange(false);
  };

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <AnimatePresence>
        {open ? (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild>
              <m.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
              />
            </Dialog.Overlay>

            <Dialog.Content
              data-lenis-prevent
              asChild
              className="fixed inset-y-0 right-0 z-50 flex h-full w-full max-w-lg flex-col overflow-y-auto overscroll-y-contain bg-transparent focus:outline-none"
            >
              <div className="relative flex h-full w-full flex-col">
                <Dialog.Title className="sr-only">Main Navigation Menu</Dialog.Title>
                <Dialog.Description className="sr-only">
                  Staggered full-screen navigation menu
                </Dialog.Description>

                {!prefersReduced ? (
                  <>
                    <m.div
                      aria-hidden="true"
                      initial={{ x: "100%" }}
                      animate={{ x: "0%" }}
                      exit={{ x: "100%" }}
                      transition={{ duration: 0.45, ease: EASE_OUT }}
                      className="absolute inset-y-0 right-0 z-1 w-full bg-[#1e293b]"
                    />
                    <m.div
                      aria-hidden="true"
                      initial={{ x: "100%" }}
                      animate={{ x: "0%" }}
                      exit={{ x: "100%" }}
                      transition={{
                        duration: 0.5,
                        delay: 0.05,
                        ease: EASE_OUT,
                      }}
                      className="absolute inset-y-0 right-0 z-2 w-full bg-signal"
                    />
                  </>
                ) : null}

                <m.aside
                  initial={{ x: prefersReduced ? 0 : "100%" }}
                  animate={{ x: 0 }}
                  exit={{ x: prefersReduced ? 0 : "100%" }}
                  transition={{
                    duration: prefersReduced ? 0 : 0.55,
                    delay: prefersReduced ? 0 : 0.1,
                    ease: EASE_OUT,
                  }}
                  className="relative z-10 flex h-full w-full flex-col justify-between border-l border-rule bg-canvas p-6 sm:p-10 shadow-2xl"
                >
                  <div className="flex items-center justify-between border-b border-rule pb-6">
                    <BrandMark />
                    <button
                      type="button"
                      onClick={() => onOpenChange(false)}
                      aria-label="Close menu"
                      className="pressable relative flex h-9 w-9 items-center justify-center rounded-full border border-rule bg-surface text-ink hover:border-ink/40"
                    >
                      <span className="relative block h-3.5 w-3.5">
                        <span className="absolute top-1/2 left-0 h-0.5 w-full -translate-y-1/2 rotate-45 rounded-full bg-current" />
                        <span className="absolute top-1/2 left-0 h-0.5 w-full -translate-y-1/2 -rotate-45 rounded-full bg-current" />
                      </span>
                    </button>
                  </div>

                  <nav aria-label="Staggered navigation" className="my-auto py-8">
                    <ul className="flex flex-col gap-2">
                      {menuItems.map((item, idx) => {
                        const isActive =
                          pathname === item.href ||
                          (item.href !== "/" && pathname.startsWith(item.href));
                        return (
                          <li key={item.href} className="overflow-hidden">
                            <m.div
                              initial={{
                                y: prefersReduced ? 0 : 40,
                                opacity: prefersReduced ? 1 : 0,
                              }}
                              animate={{ y: 0, opacity: 1 }}
                              transition={{
                                duration: prefersReduced ? 0 : 0.45,
                                delay: prefersReduced ? 0 : 0.2 + idx * 0.05,
                                ease: EASE_OUT,
                              }}
                            >
                              <Link
                                href={item.href}
                                onClick={handleNavigate}
                                className="group flex items-baseline justify-between py-1.5 transition-colors hover:text-signal"
                              >
                                <span className="flex items-baseline gap-4">
                                  <span className="font-mono text-xs font-semibold uppercase tracking-[0.08em] text-ink-muted">
                                    {item.num}
                                  </span>
                                  <span className="text-3xl font-medium tracking-tight uppercase sm:text-4xl text-ink group-hover:text-signal">
                                    {item.label}
                                  </span>
                                </span>
                                {isActive ? (
                                  <span
                                    className="h-2 w-2 rounded-full bg-signal"
                                    aria-hidden="true"
                                  />
                                ) : (
                                  <ArrowUpRight
                                    className="h-4 w-4 opacity-0 transition-opacity duration-150 group-hover:opacity-100 text-signal"
                                    aria-hidden="true"
                                  />
                                )}
                              </Link>
                            </m.div>
                          </li>
                        );
                      })}
                    </ul>
                  </nav>

                  <div className="border-t border-rule pt-6 space-y-4">
                    <div className="flex items-center justify-between text-xs text-ink-muted font-mono">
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
                </m.aside>
              </div>
            </Dialog.Content>
          </Dialog.Portal>
        ) : null}
      </AnimatePresence>
    </Dialog.Root>
  );
};
