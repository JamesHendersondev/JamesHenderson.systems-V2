import type { AppLocale } from "@/i18n/routing";

export const MESSAGE_NAMESPACES = ["common", "landing", "work", "notes", "pages", "admin"] as const;
export type MessageNamespace = (typeof MESSAGE_NAMESPACES)[number];

type MessageDictionary = Record<string, unknown>;

const loadNamespace = async (
  locale: AppLocale,
  namespace: MessageNamespace,
): Promise<MessageDictionary> => {
  switch (namespace) {
    case "common": {
      const mod = (await import(`../../messages/${locale}/common.json`)) as {
        default: MessageDictionary;
      };
      return mod.default;
    }
    case "landing": {
      const mod = (await import(`../../messages/${locale}/landing.json`)) as {
        default: MessageDictionary;
      };
      return mod.default;
    }
    case "work": {
      const mod = (await import(`../../messages/${locale}/work.json`)) as {
        default: MessageDictionary;
      };
      return mod.default;
    }
    case "notes": {
      const mod = (await import(`../../messages/${locale}/notes.json`)) as {
        default: MessageDictionary;
      };
      return mod.default;
    }
    case "pages": {
      const mod = (await import(`../../messages/${locale}/pages.json`)) as {
        default: MessageDictionary;
      };
      return mod.default;
    }
    case "admin": {
      const mod = (await import(`../../messages/${locale}/admin.json`)) as {
        default: MessageDictionary;
      };
      return mod.default;
    }
  }
};

export const getScopedMessages = async (
  locale: AppLocale,
  namespaces: readonly MessageNamespace[],
): Promise<Record<string, MessageDictionary>> => {
  const uniqueNamespaces = [...new Set(namespaces)];
  const entries = await Promise.all(
    uniqueNamespaces.map(
      async (namespace) => [namespace, await loadNamespace(locale, namespace)] as const,
    ),
  );
  return Object.fromEntries(entries);
};
