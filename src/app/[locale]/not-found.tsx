import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Button } from "@/components/ui/button";
import { CommandOpenButton } from "@/components/ui/command-open-button";
import { Link } from "@/i18n/navigation";

const LocaleNotFound = async () => {
  const t = await getTranslations("pages");
  const tCommon = await getTranslations("common");

  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto flex max-w-2xl flex-col items-center px-5 text-center sm:px-8">
        <div className="surface-elevated mb-7 w-64 overflow-hidden rounded-2xl border border-rule bg-surface p-2">
          <div className="aspect-4/3 overflow-hidden rounded-lg bg-canvas-subtle">
            <Image
              src="/images/plates/empty-state-blueprint.webp"
              alt={t("notFound.plateAlt")}
              width={1152}
              height={864}
              sizes="256px"
              className="plate-frame h-full w-full object-cover"
            />
          </div>
        </div>
        <p className="font-mono text-xs font-medium text-ink-muted tabular-nums">
          {t("notFound.code")}
        </p>
        <h1 className="mt-2 text-2xl font-medium tracking-tight text-ink sm:text-3xl">
          {t("notFound.title")}
        </h1>
        <p className="mt-3 max-w-md text-sm leading-[1.68] text-ink-body">{t("notFound.body")}</p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Button asChild size="md" variant="primary">
            <Link href="/">{t("notFound.homeCta")}</Link>
          </Button>
          <Button asChild size="md" variant="outline">
            <Link href="/work">{t("notFound.workCta")}</Link>
          </Button>
          <CommandOpenButton label={tCommon("footer.commandIndex")} />
        </div>
      </div>
    </section>
  );
};

export default LocaleNotFound;
