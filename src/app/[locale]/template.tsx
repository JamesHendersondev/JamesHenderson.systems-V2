import type { ReactNode } from "react";

interface LocaleTemplateProps {
  readonly children: ReactNode;
}

const LocaleTemplate = ({ children }: LocaleTemplateProps) => <>{children}</>;

export default LocaleTemplate;
