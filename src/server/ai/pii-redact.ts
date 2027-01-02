export interface RedactionResult {
  readonly text: string;
  readonly count: number;
}

const REDACTION_PATTERNS: readonly {
  readonly regex: RegExp;
  readonly replacement: string;
}[] = [
  {
    regex: /Bearer\s+[A-Za-z0-9._~+/=-]{12,}/gi,
    replacement: "Bearer [REDACTED_TOKEN]",
  },
  {
    regex:
      /\b(?:sk-[A-Za-z0-9_-]{16,}|AIza[0-9A-Za-z_-]{20,}|ghp_[A-Za-z0-9]{20,}|re_[A-Za-z0-9_]{16,}|xox[baprs]-[A-Za-z0-9-]{10,})\b/g,
    replacement: "[REDACTED_KEY]",
  },
  {
    regex: /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/g,
    replacement: "[REDACTED_EMAIL]",
  },
  {
    regex:
      /(?<!\w)(?:\+\d{1,3}[\s.-]?)?(?:\(\d{2,4}\)[\s.-]?)?\d{3,4}[\s.-]\d{3,4}(?:[\s.-]\d{2,4})?(?!\w)/g,
    replacement: "[REDACTED_PHONE]",
  },
];

export const redactPii = (input: string): RedactionResult => {
  let output = input;
  let count = 0;

  for (const rule of REDACTION_PATTERNS) {
    output = output.replace(rule.regex, (match) => {
      // Skip ISO dates like 2027-01-02 from phone redaction
      if (rule.replacement === "[REDACTED_PHONE]" && /^\d{4}-\d{2}-\d{2}$/.test(match)) {
        return match;
      }
      count += 1;
      return rule.replacement;
    });
  }

  return { text: output, count };
};
