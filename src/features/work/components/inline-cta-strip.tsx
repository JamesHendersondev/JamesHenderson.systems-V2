import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";

interface InlineCtaStripProps {
  readonly title: string;
  readonly body: string;
  readonly processLabel: string;
  readonly contactLabel: string;
}

const InlineCtaStrip = ({ title, body, processLabel, contactLabel }: InlineCtaStripProps) => (
  <section className="surface-dark bg-canvas py-16 text-ink md:py-20">
    <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-2">
          <h2 className="text-[clamp(1.6rem,2.8vw,2.35rem)] font-medium tracking-[-0.03em] text-ink">
            {title}
          </h2>
          <p className="max-w-xl text-sm text-ink-body sm:text-base">{body}</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Button asChild size="md" variant="outline">
            <Link href="/process">{processLabel}</Link>
          </Button>
          <Button asChild size="md" variant="primary">
            <Link href="/contact">
              <span>{contactLabel}</span>
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  </section>
);

export { InlineCtaStrip };
