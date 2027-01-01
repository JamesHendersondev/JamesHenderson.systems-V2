import { Fragment } from "react";

interface BreakableHeadingProps {
  readonly text: string;
  readonly className?: string;
}

export const BreakableHeading = ({ text, className }: BreakableHeadingProps) => {
  if (!text.includes("_") && !text.split(" ").some((word) => word.length > 14)) {
    return <span className={className}>{text}</span>;
  }

  const tokens = text.split(/([_\s]+)/g);
  let counter = 0;

  return (
    <span className={className}>
      {tokens.map((token) => {
        counter += 1;
        const key = `${token}-${counter}`;
        const shouldBreak = token === "_" || token.length > 14;
        return (
          <Fragment key={key}>
            {token}
            {shouldBreak ? <wbr /> : null}
          </Fragment>
        );
      })}
    </span>
  );
};
