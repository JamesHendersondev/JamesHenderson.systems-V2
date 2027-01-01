"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";

interface ColomboClockProps {
  readonly className?: string;
}

const formatColomboTime = (): string =>
  new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Colombo",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(new Date());

const ColomboClock = ({ className }: ColomboClockProps) => {
  const [timeText, setTimeText] = useState<string>("");

  useEffect(() => {
    const sync = () => setTimeText(formatColomboTime());
    sync();
    const timer = window.setInterval(sync, 30_000);
    return () => {
      window.clearInterval(timer);
    };
  }, []);

  return (
    <span className={cn("font-mono tabular-nums", className)}>
      {timeText !== "" ? `${timeText} IST` : "UTC+05:30"}
    </span>
  );
};

export { ColomboClock };
