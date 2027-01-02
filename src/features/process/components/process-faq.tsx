"use client";

import * as Accordion from "@radix-ui/react-accordion";
import { TextReveal } from "@/components/ui/text-reveal";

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
      <TextReveal as="h2" className="text-2xl font-medium tracking-tight text-ink">
        {heading}
      </TextReveal>
      <Accordion.Root type="single" collapsible className="mt-6 border-y border-rule">
        {items.map((item) => (
          <Accordion.Item key={item.id} value={item.id} className="border-b border-rule">
            <Accordion.Header>
              <Accordion.Trigger className="group flex w-full items-center justify-between gap-4 py-5 text-left text-sm font-medium transition-colors duration-300 ease-out-expo hover:text-ink data-[state=open]:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal sm:text-base">
                <span>{item.question}</span>
                <svg
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-current transition-transform duration-500 ease-[cubic-bezier(0.7,0,0.16,1)] group-data-[state=open]:-rotate-180"
                >
                  <path
                    d="M8 1V15"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    className="transition-opacity duration-300 group-data-[state=open]:opacity-0"
                  />
                  <path d="M1 8H15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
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
