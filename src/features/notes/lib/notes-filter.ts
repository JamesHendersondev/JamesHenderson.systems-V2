import { NOTE_TOPICS, type NoteTopic } from "@/server/contracts";

export type NoteFilterTopic = "all" | NoteTopic;

const TOPIC_SET = new Set<string>(NOTE_TOPICS);
const MAX_QUERY_LENGTH = 120;

export const parseNoteTopic = (raw: string | readonly string[] | undefined): NoteFilterTopic => {
  const first = Array.isArray(raw) ? raw[0] : raw;
  const normalized = typeof first === "string" ? first.trim().toLowerCase() : "";
  return TOPIC_SET.has(normalized) ? (normalized as NoteTopic) : "all";
};

export const parseSearchQuery = (raw: string | readonly string[] | undefined): string => {
  const first = Array.isArray(raw) ? raw[0] : raw;
  return typeof first === "string" ? first.trim().slice(0, MAX_QUERY_LENGTH) : "";
};

export interface SearchableNote {
  readonly id: string;
  readonly slug: string;
  readonly topic: NoteTopic;
  readonly title: string;
  readonly summary: string;
}

export const filterNotes = <T extends SearchableNote>(
  notes: readonly T[],
  topic: NoteFilterTopic,
  query: string,
): readonly T[] => {
  const needle = query.trim().toLowerCase();
  return notes.filter((note) => {
    if (topic !== "all" && note.topic !== topic) {
      return false;
    }
    if (needle === "") {
      return true;
    }
    return (
      note.title.toLowerCase().includes(needle) ||
      note.summary.toLowerCase().includes(needle) ||
      note.id.includes(needle) ||
      note.slug.toLowerCase().includes(needle)
    );
  });
};
