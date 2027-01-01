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
    <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
      <h2 className="text-2xl font-medium tracking-tight text-ink">{heading}</h2>
      <Accordion.Root type="single" collapsible className="mt-6 border-y border-rule">
        {items.map((item) => (
          <Accordion.Item key={item.id} value={item.id} className="border-b border-rule">
            <Accordion.Header>
              <Accordion.Trigger className="group flex w-full items-center justify-between gap-4 py-5 text-left text-sm font-medium text-ink transition-colors hover:text-signal-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal sm:text-base">
                <span>{item.question}</span>
                <ChevronDown
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-ink-muted transition-transform duration-200 ease-out-expo group-data-[state=open]:rotate-180"
                />
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Content className="accordion-content">
              <div className="accordion-inner">
                <p className="max-w-[68ch] pb-5 text-sm leading-[1.68] text-ink-body">
                  {item.answer}
                </p>
              </div>
            </Accordion.Content>
          </Accordion.Item>
        ))}
      </Accordion.Root>
    </div>
  </section>
);

export { ProcessFaq };
