import { getSiteUrl } from "@/config/site";
import { getServerEnv } from "@/server/env";
import { logger } from "@/server/logger";

const TELEGRAM_TIMEOUT_MS = 8_000;

export interface LeadNotificationPayload {
  readonly id: string;
  readonly locale: string;
}

const escapeMarkdown = (text: string): string => text.replace(/[_*[\]()~`>#+=|{}.!-]/g, "\\$&");

export const notifyNewLead = async (payload: LeadNotificationPayload): Promise<boolean> => {
  const env = getServerEnv();
  const token = env.TELEGRAM_BOT_TOKEN?.trim();
  const chatId = env.TELEGRAM_CHAT_ID?.trim();

  if (!token || !chatId) {
    logger.warn("Telegram alert skipped: TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID is missing.");
    return false;
  }

  const shortRef = payload.id.slice(0, 8);
  const siteUrl = getSiteUrl();
  const consoleLink = siteUrl !== null ? `${siteUrl.origin}/admin/leads` : "/admin/leads";

  const body = [
    `📨 *New inquiry received* \\(${escapeMarkdown(payload.locale.toUpperCase())}\\)`,
    `*Ref:* \`\\#${escapeMarkdown(shortRef)}\``,
    `*View:* ${escapeMarkdown(consoleLink)}`,
  ].join("\n");

  try {
    const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text: body,
        parse_mode: "MarkdownV2",
        disable_web_page_preview: true,
      }),
      signal: AbortSignal.timeout(TELEGRAM_TIMEOUT_MS),
    });

    if (!response.ok) {
      const errText = await response.text().catch(() => "unknown");
      logger.error({ status: response.status, errText }, "Telegram alert delivery failed");
      return false;
    }

    logger.info({ leadId: payload.id }, "Telegram alert ping delivered successfully");
    return true;
  } catch (error) {
    logger.error({ err: error, leadId: payload.id }, "Telegram alert network failure");
    return false;
  }
};
