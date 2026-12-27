import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { getNoteBySlug, LAB_NOTES } from "@/features/notes/data/notes";
import { routing } from "@/i18n/routing";

export const instant = false;

export const generateStaticParams = () =>
  routing.locales.flatMap((locale) => LAB_NOTES.map((note) => ({ locale, slug: note.slug })));

interface NoteEssayPageProps {
  readonly params: Promise<{ readonly locale: string; readonly slug: string }>;
}

const NoteEssayPage = async ({ params }: NoteEssayPageProps) => {
  const { locale, slug } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  const note = getNoteBySlug(slug);
  if (note === null) {
    notFound();
  }
  setRequestLocale(locale);

  return (
    <div className="mx-auto max-w-5xl px-5 py-20 sm:px-8 lg:px-16">
      <h1 className="font-serif text-3xl font-semibold text-ink">Hello world — {note.slug}</h1>
    </div>
  );
};

export default NoteEssayPage;
