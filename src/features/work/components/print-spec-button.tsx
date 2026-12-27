"use client";

import { Printer } from "lucide-react";
import { Button } from "@/components/ui/button";

interface PrintSpecButtonProps {
  readonly label: string;
}

const PrintSpecButton = ({ label }: PrintSpecButtonProps) => (
  <Button
    type="button"
    size="sm"
    variant="outline"
    data-print-hide="true"
    onClick={() => window.print()}
  >
    <Printer aria-hidden="true" className="h-4 w-4" />
    <span>{label}</span>
  </Button>
);

export { PrintSpecButton };
