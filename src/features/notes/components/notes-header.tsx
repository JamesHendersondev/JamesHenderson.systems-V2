import Image from "next/image";
import { DraftReveal } from "@/components/ui/draft-reveal";
import { ParallaxFrame } from "@/components/ui/parallax-frame";
import { SectionIndex } from "@/components/ui/section-index";
import {
  NotesFilterBar,
  type NotesFilterLabels,
} from "@/features/notes/components/notes-filter-bar";
import type { NoteFilterTopic } from "@/features/notes/lib/notes-filter";

interface NotesHeaderProps {
  readonly indexNum: string;
  readonly eyebrow: string;
  readonly title: string;
  readonly subtitle: string;
  readonly plateAlt: string;
  readonly activeTopic: NoteFilterTopic;
  readonly initialQuery: string;
  readonly filterLabels: NotesFilterLabels;
}

const NotesHeader = ({
  indexNum,
  eyebrow,
  title,
  subtitle,
  plateAlt,
  activeTopic,
  initialQuery,
  filterLabels,
}: NotesHeaderProps) => (
  <section className="pt-14 pb-10 sm:pt-16 md:pt-20">
    <div className="mx-auto max-w-7xl space-y-8 px-5 sm:px-8 lg:px-16">
      <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-[minmax(0,1.4fr)_minmax(0,0.6fr)] lg:gap-14">
        <DraftReveal immediate distance={8} className="min-w-0">
          <SectionIndex
            index={indexNum}
            label={eyebrow}
            heading={title}
            headingLevel="h1"
            subtitle={subtitle}
          />
        </DraftReveal>

        <figure className="mx-auto w-full max-w-60 overflow-hidden rounded-sm border border-rule bg-surface p-1.5 md:mx-0 md:ml-auto md:max-w-72">
          <ParallaxFrame
            shift={3}
            className="aspect-4/3 rounded-xs border border-rule-subtle bg-canvas-subtle"
          >
            <Image
              src="/images/plates/notes-archival-binder.webp"
              alt={plateAlt}
              width={1152}
              height={864}
              preload
              fetchPriority="high"
              sizes="(max-width: 767px) 240px, 288px"
              className="h-full w-full object-cover"
            />
          </ParallaxFrame>
        </figure>
      </div>

      <DraftReveal immediate delay={0.05} distance={8}>
        <NotesFilterBar
          activeTopic={activeTopic}
          initialQuery={initialQuery}
          labels={filterLabels}
        />
      </DraftReveal>
    </div>
  </section>
);

export { NotesHeader };
