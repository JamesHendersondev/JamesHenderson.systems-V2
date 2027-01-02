"use client";

import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

interface ShellOverlaysContextValue {
  readonly commandOpen: boolean;
  readonly setCommandOpen: (open: boolean) => void;
  readonly colophonOpen: boolean;
  readonly setColophonOpen: (open: boolean) => void;
  readonly terminalOpen: boolean;
  readonly setTerminalOpen: (open: boolean) => void;
}

const ShellOverlaysContext = createContext<ShellOverlaysContextValue | null>(null);

interface ShellOverlaysProviderProps {
  readonly children: ReactNode;
}

const ShellOverlaysProvider = ({ children }: ShellOverlaysProviderProps) => {
  const [commandOpen, setCommandOpen] = useState(false);
  const [colophonOpen, setColophonOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);

  const toggleCommand = useCallback(() => {
    setCommandOpen((prev) => !prev);
  }, []);

  const toggleTerminal = useCallback(() => {
    setTerminalOpen((prev) => !prev);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const activeEl = document.activeElement;
      const isTyping =
        activeEl instanceof HTMLInputElement ||
        activeEl instanceof HTMLTextAreaElement ||
        activeEl?.getAttribute("contenteditable") === "true";

      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setColophonOpen(false);
        setTerminalOpen(false);
        toggleCommand();
      }

      if (event.key === "`" && !event.metaKey && !event.ctrlKey && !isTyping) {
        event.preventDefault();
        setCommandOpen(false);
        setColophonOpen(false);
        toggleTerminal();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [toggleCommand, toggleTerminal]);

  const value = useMemo<ShellOverlaysContextValue>(
    () => ({
      commandOpen,
      setCommandOpen,
      colophonOpen,
      setColophonOpen,
      terminalOpen,
      setTerminalOpen,
    }),
    [commandOpen, colophonOpen, terminalOpen],
  );

  return <ShellOverlaysContext.Provider value={value}>{children}</ShellOverlaysContext.Provider>;
};

const useShellOverlays = (): ShellOverlaysContextValue => {
  const ctx = useContext(ShellOverlaysContext);
  if (ctx === null) {
    throw new Error("useShellOverlays must be used inside ShellOverlaysProvider.");
  }
  return ctx;
};

export { ShellOverlaysProvider, useShellOverlays };
