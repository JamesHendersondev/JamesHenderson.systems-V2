import { hasLocale } from "next-intl";
import { getRequestConfig } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { getScopedMessages, MESSAGE_NAMESPACES } from "@/i18n/scoped-messages";

const requestConfig = getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;
  const locale = hasLocale(routing.locales, requested) ? requested : routing.defaultLocale;
  const messages = await getScopedMessages(locale, MESSAGE_NAMESPACES);

  return {
    locale,
    messages,
  };
});

export default requestConfig;
