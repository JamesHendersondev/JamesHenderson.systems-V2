import "@fontsource-variable/newsreader";
import type { ReactNode } from "react";

interface NoteEssayLayoutProps {
  readonly children: ReactNode;
}

const NoteEssayLayout = ({ children }: NoteEssayLayoutProps) => <>{children}</>;

export default NoteEssayLayout;
