import type { ReactNode } from "react";

interface LocaleTemplateProps {
  readonly children: ReactNode;
}

const LocaleTemplate = ({ children }: LocaleTemplateProps) => (
  <div className="page-enter">{children}</div>
);

export default LocaleTemplate;
