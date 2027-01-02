interface BlurTextProps {
  readonly text: string;
  readonly className?: string;
  readonly delayOffset?: number;
}

const buildWordTokens = (
  text: string,
): readonly { readonly word: string; readonly key: string }[] => {
  const seen = new Map<string, number>();
  return text.split(" ").map((word) => {
    const count = (seen.get(word) ?? 0) + 1;
    seen.set(word, count);
    return { word, key: `${word}#${count}` };
  });
};

const BlurText = ({ text, className, delayOffset = 0 }: BlurTextProps) => {
  const wordTokens = buildWordTokens(text);

  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      {wordTokens.map((token, idx) => (
        <span
          key={token.key}
          aria-hidden="true"
          className="hero-word-settle inline-block will-change-[transform,filter]"
          style={{
            animationDelay: `${(delayOffset + idx * 0.055).toFixed(3)}s`,
          }}
        >
          {token.word}
          {idx < wordTokens.length - 1 ? "\u00A0" : ""}
        </span>
      ))}
    </span>
  );
};

export { BlurText };
