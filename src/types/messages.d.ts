import type { routing } from "@/i18n/routing";
import type commonMessages from "../../messages/en/common.json";
import type landingMessages from "../../messages/en/landing.json";

declare module "next-intl" {
  interface AppConfig {
    Locale: (typeof routing.locales)[number];
    Messages: {
      common: typeof commonMessages;
      landing: typeof landingMessages;
    };
  }
}
