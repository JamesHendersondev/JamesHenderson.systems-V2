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
}

const ShellOverlaysContext = createContext<ShellOverlaysContextValue | null>(null);

interface ShellOverlaysProviderProps {
  readonly children: ReactNode;
}

const ShellOverlaysProvider = ({ children }: ShellOverlaysProviderProps) => {
  const [commandOpen, setCommandOpen] = useState(false);
  const [colophonOpen, setColophonOpen] = useState(false);

  const toggleCommand = useCallback(() => {
    setCommandOpen((prev) => !prev);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setColophonOpen(false);
        toggleCommand();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [toggleCommand]);

  const value = useMemo<ShellOverlaysContextValue>(
    () => ({
      commandOpen,
      setCommandOpen,
      colophonOpen,
      setColophonOpen,
    }),
    [commandOpen, colophonOpen],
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
