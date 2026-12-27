import type { routing } from "@/i18n/routing";
import type adminMessages from "../../messages/en/admin.json";
import type commonMessages from "../../messages/en/common.json";
import type landingMessages from "../../messages/en/landing.json";
import type notesMessages from "../../messages/en/notes.json";
import type pagesMessages from "../../messages/en/pages.json";
import type workMessages from "../../messages/en/work.json";

declare module "next-intl" {
  interface AppConfig {
    Locale: (typeof routing.locales)[number];
    Messages: {
      common: typeof commonMessages;
      landing: typeof landingMessages;
      work: typeof workMessages;
      notes: typeof notesMessages;
      pages: typeof pagesMessages;
      admin: typeof adminMessages;
    };
  }
}
