"use client";

import { Search } from "lucide-react";
import { useShellOverlays } from "@/components/providers/shell-overlays-provider";
import { Button } from "@/components/ui/button";

interface CommandOpenButtonProps {
  readonly label: string;
}

const CommandOpenButton = ({ label }: CommandOpenButtonProps) => {
  const { setCommandOpen } = useShellOverlays();

  return (
    <Button type="button" size="md" variant="outline" onClick={() => setCommandOpen(true)}>
      <Search aria-hidden="true" className="h-4 w-4" />
      <span>{label}</span>
    </Button>
  );
};

export { CommandOpenButton };
