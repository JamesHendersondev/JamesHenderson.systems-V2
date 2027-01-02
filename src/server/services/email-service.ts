import { getSiteUrl, siteConfig } from "@/config/site";
import type { ContactLocale } from "@/server/contracts";
import { getServerEnv } from "@/server/env";
import { logger } from "@/server/logger";

const RESEND_API_URL = "https://api.resend.com/emails";
const RESEND_TIMEOUT_MS = 8_000;

export type SendEmailResult =
  | { readonly ok: true; readonly messageId: string }
  | {
      readonly ok: false;
      readonly reason: "unconfigured" | "provider_error" | "network_error";
      readonly status?: number;
    };

interface ResendConfig {
  readonly apiKey: string;
  readonly fromEmail: string;
}

interface ResendDispatchInput {
  readonly to: string;
  readonly replyTo?: string;
  readonly subject: string;
  readonly html: string;
  readonly text: string;
  readonly idempotencyKey: string;
  readonly fetchImpl?: typeof fetch;
}

export const escapeHtml = (value: string): string =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const stripHeaderBreaks = (value: string): string => value.replace(/[\r\n]+/g, " ").trim();

const formatHtmlMultiline = (value: string): string =>
  value
    .split(/\r?\n/)
    .map((line) => escapeHtml(line))
    .join("<br />");

const resolveResendConfig = (): ResendConfig | null => {
  const env = getServerEnv();
  const apiKey = env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    return null;
  }
  const fromEmail = stripHeaderBreaks(env.RESEND_FROM_EMAIL?.trim() || siteConfig.email);
  return { apiKey, fromEmail };
};

export const isEmailConfigured = (): boolean => resolveResendConfig() !== null;

const wrapEmailLayout = (heading: string, contentHtml: string, footerNote: string): string =>
  `
<!doctype html>
<html lang="en">
  <body style="margin:0;padding:24px;background-color:#f6f6f4;color:#0b101b;font-family:ui-sans-serif,system-ui,-apple-system,sans-serif;">
    <div style="max-width:600px;margin:0 auto;background-color:#ffffff;border:1px solid #d6dad4;border-radius:12px;padding:28px;">
      <p style="margin:0 0 12px;font-family:ui-monospace,SFMono-Regular,monospace;font-size:11px;letter-spacing:0.06em;text-transform:uppercase;color:#526074;">
        James Henderson · jameshendersondev.com
      </p>
      <h1 style="margin:0 0 16px;font-size:20px;font-weight:600;line-height:1.3;color:#0b101b;">
        ${escapeHtml(heading)}
      </h1>
      <div style="font-size:14px;line-height:1.65;color:#334155;">
        ${contentHtml}
      </div>
      <hr style="margin:24px 0 16px;border:0;border-top:1px solid #e2e8f0;" />
      <p style="margin:0;font-size:12px;line-height:1.5;color:#526074;">
        ${escapeHtml(footerNote)}
      </p>
    </div>
  </body>
</html>`.trim();

const sendResendRequest = async (input: ResendDispatchInput): Promise<SendEmailResult> => {
  const config = resolveResendConfig();
  if (config === null) {
    return { ok: false, reason: "unconfigured" };
  }

  const fetchFn = input.fetchImpl ?? fetch;
  const safeTo = stripHeaderBreaks(input.to);
  const safeSubject = stripHeaderBreaks(input.subject);
  const safeReplyTo = input.replyTo !== undefined ? stripHeaderBreaks(input.replyTo) : undefined;

  const payload = {
    from: `${siteConfig.name} <${config.fromEmail}>`,
    to: [safeTo],
    ...(safeReplyTo !== undefined ? { reply_to: safeReplyTo } : {}),
    subject: safeSubject,
    html: input.html,
    text: input.text,
  };

  try {
    const response = await fetchFn(RESEND_API_URL, {
      method: "POST",
      headers: {
        authorization: `Bearer ${config.apiKey}`,
        "content-type": "application/json",
        "idempotency-key": input.idempotencyKey,
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(RESEND_TIMEOUT_MS),
    });

    if (!response.ok) {
      let providerErrorName = "unknown";
      try {
        const errBody = (await response.json()) as { readonly name?: unknown };
        if (typeof errBody.name === "string") {
          providerErrorName = errBody.name;
        }
      } catch {
        // Response body was not JSON
      }
      logger.error(
        {
          status: response.status,
          providerErrorName,
          idempotencyKey: input.idempotencyKey,
        },
        "Resend email delivery rejected",
      );
      return { ok: false, reason: "provider_error", status: response.status };
    }

    const parsed = (await response.json()) as { readonly id?: unknown };
    if (typeof parsed.id !== "string" || parsed.id.trim() === "") {
      logger.error({ idempotencyKey: input.idempotencyKey }, "Resend returned invalid message id");
      return { ok: false, reason: "provider_error", status: response.status };
    }

    return { ok: true, messageId: parsed.id };
  } catch (error) {
    logger.error(
      {
        errorName: error instanceof Error ? error.name : "UnknownError",
        idempotencyKey: input.idempotencyKey,
      },
      "Resend email request failed",
    );
    return { ok: false, reason: "network_error" };
  }
};

export const sendVisitorAck = async (params: {
  readonly id: string;
  readonly name: string;
  readonly email: string;
  readonly locale: ContactLocale;
  readonly fetchImpl?: typeof fetch;
}): Promise<SendEmailResult> => {
  const shortRef = params.id.slice(0, 8);
  const isGerman = params.locale === "de";

  const subject = isGerman
    ? `Ihre Nachricht ist eingegangen (#${shortRef})`
    : `We received your inquiry (#${shortRef})`;

  const heading = isGerman ? "Vielen Dank für Ihre Nachricht" : "Thanks for reaching out";

  const text = isGerman
    ? [
        `Hallo ${params.name},`,
        "",
        "vielen Dank für Ihre Nachricht. Ihre Anfrage wurde sicher gespeichert.",
        "Ich melde mich in der Regel innerhalb eines Werktags persönlich bei Ihnen.",
        "",
        `Referenz: #${shortRef}`,
        `Direkter Kontakt: ${siteConfig.email}`,
        "",
        `Viele Grüße`,
        siteConfig.name,
      ].join("\n")
    : [
        `Hi ${params.name},`,
        "",
        "Thanks for getting in touch. Your inquiry has been saved.",
        "I usually reply personally within one business day.",
        "",
        `Reference: #${shortRef}`,
        `Direct email: ${siteConfig.email}`,
        "",
        "Best,",
        siteConfig.name,
      ].join("\n");

  const contentHtml = isGerman
    ? `<p style="margin:0 0 12px;">Hallo ${escapeHtml(params.name)},</p>
       <p style="margin:0 0 12px;">vielen Dank für Ihre Nachricht. Ihre Anfrage wurde sicher gespeichert. Ich melde mich in der Regel innerhalb eines Werktags persönlich bei Ihnen.</p>
       <p style="margin:0;font-family:ui-monospace,SFMono-Regular,monospace;font-size:12px;color:#526074;">Referenz: #${escapeHtml(shortRef)}</p>`
    : `<p style="margin:0 0 12px;">Hi ${escapeHtml(params.name)},</p>
       <p style="margin:0 0 12px;">Thanks for getting in touch. Your inquiry has been saved and I usually reply personally within one business day.</p>
       <p style="margin:0;font-family:ui-monospace,SFMono-Regular,monospace;font-size:12px;color:#526074;">Reference: #${escapeHtml(shortRef)}</p>`;

  const footer = isGerman
    ? `Automatische Eingangsbestätigung · Antworten Sie direkt an ${siteConfig.email} · Anfragen werden nach 90 Tagen automatisch gelöscht.`
    : `Automated confirmation · Reply directly to ${siteConfig.email} · Inquiries auto-delete after 90 days.`;

  return sendResendRequest({
    to: params.email,
    replyTo: resolveResendConfig()?.fromEmail ?? siteConfig.email,
    subject,
    html: wrapEmailLayout(heading, contentHtml, footer),
    text,
    idempotencyKey: `visitor-ack:${params.id}`,
    ...(params.fetchImpl !== undefined ? { fetchImpl: params.fetchImpl } : {}),
  });
};

export const sendOperatorAlert = async (params: {
  readonly id: string;
  readonly name: string;
  readonly email: string;
  readonly message: string;
  readonly locale: ContactLocale;
  readonly fetchImpl?: typeof fetch;
}): Promise<SendEmailResult> => {
  const config = resolveResendConfig();
  if (config === null) {
    return { ok: false, reason: "unconfigured" };
  }

  const shortRef = params.id.slice(0, 8);
  const siteUrl = getSiteUrl();
  const leadsUrl = siteUrl !== null ? `${siteUrl.origin}/admin/leads` : null;

  const subject = `New inquiry #${shortRef} — ${stripHeaderBreaks(params.name)} (${params.locale.toUpperCase()})`;
  const heading = `New inquiry received (#${shortRef})`;

  const text = [
    `From: ${params.name} <${params.email}>`,
    `Locale: ${params.locale.toUpperCase()}`,
    `Reference: ${params.id}`,
    ...(leadsUrl !== null ? [`Console: ${leadsUrl}`] : []),
    "",
    params.message,
  ].join("\n");

  const linkHtml =
    leadsUrl !== null
      ? `<p style="margin:16px 0 0;"><a href="${escapeHtml(leadsUrl)}" style="color:#1d4ed8;text-decoration:underline;">Open /admin/leads</a></p>`
      : "";

  const contentHtml = `<p style="margin:0 0 8px;"><strong>From:</strong> ${escapeHtml(params.name)} &lt;${escapeHtml(params.email)}&gt;</p>
    <p style="margin:0 0 8px;"><strong>Locale:</strong> ${escapeHtml(params.locale.toUpperCase())}</p>
    <p style="margin:0 0 14px;"><strong>Reference:</strong> <code style="font-family:ui-monospace,monospace;">${escapeHtml(params.id)}</code></p>
    <div style="background-color:#f6f6f4;border:1px solid #e2e8f0;border-radius:8px;padding:14px;color:#0b101b;">${formatHtmlMultiline(params.message)}</div>
    ${linkHtml}`;

  return sendResendRequest({
    to: config.fromEmail,
    replyTo: params.email,
    subject,
    html: wrapEmailLayout(
      heading,
      contentHtml,
      "Replying to this email addresses the visitor directly via Reply-To.",
    ),
    text,
    idempotencyKey: `operator-alert:${params.id}`,
    ...(params.fetchImpl !== undefined ? { fetchImpl: params.fetchImpl } : {}),
  });
};

export const sendOperatorReply = async (params: {
  readonly to: string;
  readonly subject: string;
  readonly body: string;
  readonly idempotencyKey: string;
  readonly fetchImpl?: typeof fetch;
}): Promise<SendEmailResult> => {
  const fromEmail = resolveResendConfig()?.fromEmail ?? siteConfig.email;
  const contentHtml = `<div>${formatHtmlMultiline(params.body)}</div>`;

  return sendResendRequest({
    to: params.to,
    replyTo: fromEmail,
    subject: params.subject,
    html: wrapEmailLayout(
      params.subject,
      contentHtml,
      `Sent directly from ${siteConfig.name} (${fromEmail}).`,
    ),
    text: params.body,
    idempotencyKey: params.idempotencyKey,
    ...(params.fetchImpl !== undefined ? { fetchImpl: params.fetchImpl } : {}),
  });
};
