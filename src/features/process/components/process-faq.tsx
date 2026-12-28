"use client";

import * as Accordion from "@radix-ui/react-accordion";
import { ChevronDown } from "lucide-react";

export interface FaqItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}

interface ProcessFaqProps {
  readonly heading: string;
  readonly items: readonly FaqItem[];
}

const ProcessFaq = ({ heading, items }: ProcessFaqProps) => (
  <section className="pb-16 md:pb-24">
    <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-16">
      <h2 className="text-2xl font-semibold tracking-tight text-ink">{heading}</h2>
      <Accordion.Root
        type="single"
        collapsible
        className="mt-6 rounded-sm border border-rule bg-surface"
      >
        {items.map((item) => (
          <Accordion.Item
            key={item.id}
            value={item.id}
            className="border-b border-rule last:border-b-0"
          >
            <Accordion.Header>
              <Accordion.Trigger className="group flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-medium text-ink transition-colors duration-150 ease-draft hover:bg-canvas-subtle focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-signal sm:px-6 sm:text-base">
                <span>{item.question}</span>
                <ChevronDown
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-ink-muted transition-transform duration-150 ease-draft group-data-[state=open]:rotate-180"
                />
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Content className="border-t border-rule-subtle px-5 py-4 text-sm leading-[1.68] text-ink-body sm:px-6">
              {item.answer}
            </Accordion.Content>
          </Accordion.Item>
        ))}
      </Accordion.Root>
    </div>
  </section>
);

export { ProcessFaq };
