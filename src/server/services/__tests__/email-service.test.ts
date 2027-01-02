import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { resetServerEnvCache } from "@/server/env";
import { logger } from "@/server/logger";
import {
  escapeHtml,
  isEmailConfigured,
  sendOperatorAlert,
  sendOperatorReply,
  sendVisitorAck,
} from "@/server/services/email-service";

const TEST_API_KEY = "re_synthetic_canary_key_never_log_me";
const TEST_FROM = "contact@jameshendersondev.com";

beforeEach(() => {
  vi.stubEnv("NODE_ENV", "test");
  vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://example.invalid");
  vi.stubEnv("RESEND_API_KEY", TEST_API_KEY);
  vi.stubEnv("RESEND_FROM_EMAIL", TEST_FROM);
  resetServerEnvCache();
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
  resetServerEnvCache();
});

describe("server/services/email-service", () => {
  it("escapes HTML special characters", () => {
    expect(escapeHtml(`<script>alert("x" & 'y')</script>`)).toBe(
      "&lt;script&gt;alert(&quot;x&quot; &amp; &#39;y&#39;)&lt;/script&gt;",
    );
  });

  it("returns unconfigured without calling fetch when RESEND_API_KEY is absent", async () => {
    vi.stubEnv("RESEND_API_KEY", "");
    resetServerEnvCache();

    const fetchMock = vi.fn<typeof fetch>();
    expect(isEmailConfigured()).toBe(false);

    const res = await sendOperatorReply({
      to: "visitor@example.com",
      subject: "Hello",
      body: "Testing absent key.",
      idempotencyKey: "lead-reply:1",
      fetchImpl: fetchMock,
    });
    expect(res).toEqual({ ok: false, reason: "unconfigured" });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("sends Bearer header, Idempotency-Key, escaped HTML, and strips CRLF header breaks", async () => {
    let capturedUrl = "";
    let capturedInit: RequestInit | undefined;

    const fetchMock = vi.fn<typeof fetch>(async (url, init) => {
      capturedUrl = String(url);
      capturedInit = init;
      return Response.json({ id: "re_msg_001" }, { status: 200 });
    });

    const result = await sendOperatorReply({
      to: "visitor@example.com",
      subject: "Re: Inquiry\r\nBcc: evil@example.com",
      body: "Hello <script>alert(1)</script>\nLine two",
      idempotencyKey: "lead-reply:550e8400-e29b-41d4-a716-446655440000",
      fetchImpl: fetchMock,
    });

    expect(result).toEqual({ ok: true, messageId: "re_msg_001" });
    expect(capturedUrl).toBe("https://api.resend.com/emails");

    const headers = capturedInit?.headers as Record<string, string>;
    expect(headers.authorization).toBe(`Bearer ${TEST_API_KEY}`);
    expect(headers["idempotency-key"]).toBe("lead-reply:550e8400-e29b-41d4-a716-446655440000");

    const body = JSON.parse(String(capturedInit?.body)) as {
      from: string;
      to: string[];
      reply_to: string;
      subject: string;
      html: string;
      text: string;
    };
    expect(body.from).toContain(TEST_FROM);
    expect(body.to).toEqual(["visitor@example.com"]);
    expect(body.reply_to).toBe(TEST_FROM);
    expect(body.subject).not.toMatch(/[\r\n]/);
    expect(body.html).toContain("&lt;script&gt;alert(1)&lt;/script&gt;");
    expect(body.html).not.toContain("<script>");
    expect(body.html).toContain("<br />");
  });

  it("sets reply_to to visitor email on operator alerts and localizes visitor ack", async () => {
    const payloads: Record<string, unknown>[] = [];
    const fetchMock = vi.fn<typeof fetch>(async (_url, init) => {
      payloads.push(JSON.parse(String(init?.body)) as Record<string, unknown>);
      return Response.json({ id: "re_msg_002" }, { status: 200 });
    });

    await sendOperatorAlert({
      id: "550e8400-e29b-41d4-a716-446655440000",
      name: "Hannah <img src=x onerror=alert(1)>",
      email: "hannah@example.com",
      message: "Need help with Postgres",
      locale: "de",
      fetchImpl: fetchMock,
    });

    await sendVisitorAck({
      id: "550e8400-e29b-41d4-a716-446655440000",
      name: "Hannah",
      email: "hannah@example.com",
      locale: "de",
      fetchImpl: fetchMock,
    });

    expect(payloads[0]?.from).toContain(TEST_FROM);
    expect(payloads[0]?.to).toEqual([TEST_FROM]);
    expect(payloads[0]?.reply_to).toBe("hannah@example.com");
    expect(String(payloads[0]?.html)).toContain("&lt;img src=x onerror=alert(1)&gt;");
    expect(String(payloads[1]?.subject)).toContain("Ihre Nachricht ist eingegangen");
  });

  it("handles provider errors and timeouts without leaking RESEND_API_KEY in logs", async () => {
    const logErrorSpy = vi.spyOn(logger, "error");

    const errFetch = vi.fn<typeof fetch>(async () =>
      Response.json({ name: "validation_error", message: "bad domain" }, { status: 422 }),
    );
    const providerRes = await sendOperatorReply({
      to: "visitor@example.com",
      subject: "Subject",
      body: "Message body",
      idempotencyKey: "lead-reply:err",
      fetchImpl: errFetch,
    });
    expect(providerRes).toEqual({
      ok: false,
      reason: "provider_error",
      status: 422,
    });

    const timeoutFetch = vi.fn<typeof fetch>(async () => {
      throw new DOMException("Timed out", "TimeoutError");
    });
    const timeoutRes = await sendOperatorReply({
      to: "visitor@example.com",
      subject: "Subject",
      body: "Message body",
      idempotencyKey: "lead-reply:timeout",
      fetchImpl: timeoutFetch,
    });
    expect(timeoutRes).toEqual({ ok: false, reason: "network_error" });

    expect(JSON.stringify(logErrorSpy.mock.calls)).not.toContain(TEST_API_KEY);
  });
});
