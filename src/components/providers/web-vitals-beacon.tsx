"use client";

import { useReportWebVitals } from "next/web-vitals";
import { WEB_VITAL_NAMES } from "@/server/contracts";

const ALLOWED_VITALS = new Set<string>(WEB_VITAL_NAMES);

const handleMetricResponse = (response: Response): void => {
  if (!response.ok) {
    return;
  }
};

const handleMetricError = (): void => {
  return;
};

const WebVitalsBeacon = () => {
  useReportWebVitals((metric) => {
    if (process.env.NODE_ENV !== "production") {
      return;
    }
    if (!ALLOWED_VITALS.has(metric.name)) {
      return;
    }

    const payload = {
      id: metric.id,
      name: metric.name,
      value: metric.value,
      rating: metric.rating,
      delta: metric.delta,
      navigationType: metric.navigationType,
      path: window.location.pathname,
    };

    void fetch("/api/vitals", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload),
      keepalive: true,
      signal: AbortSignal.timeout(5_000),
    }).then(handleMetricResponse, handleMetricError);
  });

  return null;
};

export { WebVitalsBeacon };
