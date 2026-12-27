import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";

const LocaleNotFound = async () => {
  const t = await getTranslations("pages");

  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto flex max-w-2xl flex-col items-center px-5 text-center sm:px-8">
        <div className="mb-6 aspect-4/3 w-60 overflow-hidden rounded-xs border border-rule bg-canvas-subtle">
          <Image
            src="/images/plates/empty-state-blueprint.webp"
            alt={t("notFound.plateAlt")}
            width={1152}
            height={864}
            sizes="240px"
            className="h-full w-full object-cover"
          />
        </div>
        <p className="font-mono text-xs font-medium text-ink-muted tabular-nums">
          {t("notFound.code")}
        </p>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
          {t("notFound.title")}
        </h1>
        <p className="mt-3 max-w-md text-sm leading-[1.68] text-ink-body">{t("notFound.body")}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button asChild size="md" variant="primary">
            <Link href="/">{t("notFound.homeCta")}</Link>
          </Button>
          <Button asChild size="md" variant="outline">
            <Link href="/work">{t("notFound.workCta")}</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default LocaleNotFound;
