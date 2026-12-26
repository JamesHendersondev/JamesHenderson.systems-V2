import { z } from "zod";

export const WEB_VITAL_NAMES = ["LCP", "INP", "CLS", "FCP", "TTFB"] as const;
export const WEB_VITAL_RATINGS = ["good", "needs-improvement", "poor"] as const;
export const WEB_VITAL_NAV_TYPES = [
  "navigate",
  "reload",
  "back-forward",
  "back-forward-cache",
  "prerender",
  "restore",
] as const;

const isRelativePathname = (value: string): boolean =>
  value.startsWith("/") && !value.startsWith("//") && !value.includes("?") && !value.includes("#");

export const WebVitalMetricSchema = z.object({
  id: z.string().trim().min(1).max(128),
  name: z.enum(WEB_VITAL_NAMES),
  value: z.number().finite().nonnegative().max(600_000),
  rating: z.enum(WEB_VITAL_RATINGS),
  delta: z.number().finite().nonnegative().max(600_000).optional(),
  navigationType: z.enum(WEB_VITAL_NAV_TYPES).optional(),
  path: z
    .string()
    .trim()
    .min(1)
    .max(256)
    .refine(
      isRelativePathname,
      "Path must be a relative pathname without query strings or hashes.",
    ),
});

export type WebVitalMetricName = z.infer<typeof WebVitalMetricSchema>["name"];
export type WebVitalMetric = z.infer<typeof WebVitalMetricSchema>;
