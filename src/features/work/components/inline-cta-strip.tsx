import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DraftReveal } from "@/components/ui/draft-reveal";
import { Link } from "@/i18n/navigation";

interface InlineCtaStripProps {
  readonly title: string;
  readonly body: string;
  readonly processLabel: string;
  readonly contactLabel: string;
}

const InlineCtaStrip = ({ title, body, processLabel, contactLabel }: InlineCtaStripProps) => (
  <section className="pb-20 md:pb-28">
    <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-16">
      <DraftReveal>
        <div className="flex flex-col gap-6 rounded-sm border border-rule bg-surface p-7 sm:p-9 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-1.5">
            <h2 className="text-lg font-semibold tracking-tight text-ink">{title}</h2>
            <p className="text-sm text-ink-body">{body}</p>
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
      </DraftReveal>
    </div>
  </section>
);

export { InlineCtaStrip };
