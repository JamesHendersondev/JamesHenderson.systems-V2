import { Fragment } from "react";

interface BreakableHeadingProps {
  readonly text: string;
  readonly className?: string;
}

export const BreakableHeading = ({ text, className }: BreakableHeadingProps) => {
  if (!text.includes("_") && !text.includes("-")) {
    return <span className={className}>{text}</span>;
  }

  const tokens = text.split(/([_-])/g);
  let counter = 0;

  return (
    <span className={className}>
      {tokens.map((token) => {
        counter += 1;
        const key = `${token}-${counter}`;
        const isSeparator = token === "_" || token === "-";
        return (
          <Fragment key={key}>
            {token}
            {isSeparator ? <wbr /> : null}
          </Fragment>
        );
      })}
    </span>
  );
};
