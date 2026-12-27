import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Button } from "@/components/ui/button";
import { CodeBlock } from "@/components/ui/code-block";
import { SectionIndex } from "@/components/ui/section-index";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

interface HomePageProps {
  readonly params: Promise<{ readonly locale: string }>;
}

const SAMPLE_SNIPPET = `import { createDbClient } from "@/server/db/client";

const db = createDbClient();
const rows = await db.query.contactInquiries.findMany({ limit: 10 });`;

const HomePage = async ({ params }: HomePageProps) => {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const tLanding = await getTranslations({ locale, namespace: "landing" });
  const tCommon = await getTranslations({ locale, namespace: "common" });

  return (
    <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28 lg:px-16">
      <div className="max-w-3xl space-y-8">
        <SectionIndex
          index="00"
          label={tLanding("shell.eyebrow")}
          heading={tLanding("shell.title")}
          headingLevel="h1"
          subtitle={tLanding("shell.summary")}
        />
        <div className="flex flex-wrap items-center gap-4">
          <Button asChild size="lg" variant="primary">
            <Link href="/work">{tLanding("shell.primaryAction")}</Link>
          </Button>
          <span className="font-mono text-xs text-ink-muted">
            {tLanding("shell.secondaryAction")} (⌘K / Ctrl+K)
          </span>
        </div>
        <CodeBlock
          code={SAMPLE_SNIPPET}
          lang="typescript"
          filename="example.ts"
          copyLabels={{
            copy: tCommon("codeBlock.copy"),
            copied: tCommon("codeBlock.copied"),
            failed: tCommon("codeBlock.copyFailed"),
          }}
        />
      </div>
    </div>
  );
};

export default HomePage;
