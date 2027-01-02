import type { z } from "zod";

const extractJsonCandidate = (rawText: string): string => {
  const trimmed = rawText.trim();
  if (trimmed === "") {
    return "";
  }

  const fenceMatch = /```(?:json)?\s*([\s\S]*?)```/i.exec(trimmed);
  if (fenceMatch?.[1] !== undefined) {
    return fenceMatch[1].trim();
  }

  const firstBrace = trimmed.indexOf("{");
  const lastBrace = trimmed.lastIndexOf("}");
  if (firstBrace !== -1 && lastBrace > firstBrace) {
    return trimmed.slice(firstBrace, lastBrace + 1);
  }

  const firstBracket = trimmed.indexOf("[");
  const lastBracket = trimmed.lastIndexOf("]");
  if (firstBracket !== -1 && lastBracket > firstBracket) {
    return trimmed.slice(firstBracket, lastBracket + 1);
  }

  return trimmed;
};

export type JsonParseResult<T> =
  | { readonly ok: true; readonly data: T }
  | { readonly ok: false; readonly error: string };

export const parseModelJson = <T>(rawText: string, schema: z.ZodType<T>): JsonParseResult<T> => {
  const candidate = extractJsonCandidate(rawText);
  if (candidate === "") {
    return { ok: false, error: "Empty model response" };
  }

  let parsedJson: unknown;
  try {
    parsedJson = JSON.parse(candidate) as unknown;
  } catch {
    return { ok: false, error: "Model response was not valid JSON" };
  }

  const validated = schema.safeParse(parsedJson);
  if (!validated.success) {
    const summary = validated.error.issues
      .map((issue) => `${issue.path.join(".") || "root"}: ${issue.message}`)
      .join("; ");
    return { ok: false, error: `Model JSON failed validation: ${summary}` };
  }

  return { ok: true, data: validated.data };
};
