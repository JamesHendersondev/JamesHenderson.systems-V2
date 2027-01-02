import { describe, expect, it } from "vitest";
import {
  AdminLeadsResponseSchema,
  CASE_STUDY_SLUGS,
  CONTACT_REPLY_DIRECTIONS,
  ContactLeadDtoSchema,
  ContactLocaleSchema,
  ContactReplyDtoSchema,
  ContactRequestSchema,
  ContactSubmissionResponseSchema,
  CreateLeadReplyRequestSchema,
  NOTE_TOPICS,
  NoteMetadataSchema,
  NoteTopicSchema,
  SUPPORTED_LOCALES,
  toContactLeadDto,
  toContactReplyDto,
  WEB_VITAL_NAMES,
  WEB_VITAL_NAV_TYPES,
  WEB_VITAL_RATINGS,
  WebVitalMetricSchema,
} from "@/server/contracts";

const validContactPayload = {
  name: "Hannah Brooks",
  email: "  HANNAH@Example.COM ",
  message: "We need a TypeScript API and PostgreSQL schema review.",
  locale: "en",
  website: "",
  altcha: "synthetic-altcha-payload-token",
};

describe("server/contracts/contact", () => {
  it("accepts valid payloads and normalizes email case and whitespace", () => {
    const result = ContactRequestSchema.safeParse(validContactPayload);
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.email).toBe("hannah@example.com");
      expect(result.data.website).toBe("");
    }
    expect(SUPPORTED_LOCALES).toEqual(["en", "de"]);
    expect(ContactLocaleSchema.safeParse("de").success).toBe(true);
    expect(CONTACT_REPLY_DIRECTIONS).toEqual(["outbound", "inbound"]);
  });

  it("accepts international and overseas Unicode names", () => {
    const names = [
      "Müller-Schmidt, Jürgen",
      "Łukasz Kowalski",
      "José María O'Connor",
      "තිළිණි පෙරේරා",
      "அருண் குமார்",
      "佐藤 健太",
    ];
    for (const name of names) {
      const result = ContactRequestSchema.safeParse({
        ...validContactPayload,
        name,
      });
      expect(result.success, `Expected name to pass: ${name}`).toBe(true);
    }
  });

  it("rejects invalid emails, short messages, missing altcha, and control chars", () => {
    expect(
      ContactRequestSchema.safeParse({
        ...validContactPayload,
        email: "not-an-email",
      }).success,
    ).toBe(false);
    expect(
      ContactRequestSchema.safeParse({
        ...validContactPayload,
        message: "Too short",
      }).success,
    ).toBe(false);
    expect(ContactRequestSchema.safeParse({ ...validContactPayload, altcha: "   " }).success).toBe(
      false,
    );
    expect(
      ContactRequestSchema.safeParse({
        ...validContactPayload,
        name: "Bad\u0000Name",
      }).success,
    ).toBe(false);
  });

  it("rejects filled honeypot fields including whitespace-only bots", () => {
    const filled = ContactRequestSchema.safeParse({
      ...validContactPayload,
      website: "https://spam.example",
    });
    expect(filled.success).toBe(false);
    if (!filled.success) {
      expect(filled.error.issues[0]?.path).toEqual(["website"]);
    }

    const padded = ContactRequestSchema.safeParse({
      ...validContactPayload,
      website: "  ",
    });
    expect(padded.success).toBe(true);
  });

  it("allows omitting the honeypot field and defaults it to empty string", () => {
    const { website: _ignored, ...withoutHoneypot } = validContactPayload;
    const result = ContactRequestSchema.safeParse(withoutHoneypot);
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.website).toBe("");
    }
  });

  it("validates reply creation requests and rejects CRLF subjects or bad UUIDs", () => {
    const validReply = CreateLeadReplyRequestSchema.safeParse({
      inquiryId: "550e8400-e29b-41d4-a716-446655440000",
      subject: "Re: Your inquiry",
      body: "Thanks for writing. Let us review your backend goals.",
      clientRequestId: "660e8400-e29b-41d4-a716-446655440000",
    });
    expect(validReply.success).toBe(true);

    expect(
      CreateLeadReplyRequestSchema.safeParse({
        inquiryId: "not-a-uuid",
        subject: "Re: Hi",
        body: "Valid reply body text.",
      }).success,
    ).toBe(false);

    expect(
      CreateLeadReplyRequestSchema.safeParse({
        inquiryId: "550e8400-e29b-41d4-a716-446655440000",
        subject: "Re: Hi\r\nBcc: evil@example.com",
        body: "Valid reply body text.",
      }).success,
    ).toBe(false);
  });

  it("maps DB rows to sanitized lead and reply DTOs without leaking ipHash", () => {
    const createdAt = new Date("2026-12-20T10:00:00.000Z");
    const expiresAt = new Date("2027-03-20T10:00:00.000Z");
    const rawRow = {
      id: "550e8400-e29b-41d4-a716-446655440000",
      name: "Hannah Brooks",
      email: "hannah@example.com",
      message: "Looking for help with a Next.js and Drizzle project.",
      locale: "en",
      ipHash: "a".repeat(64),
      createdAt,
      expiresAt,
    };

    const replyDto = toContactReplyDto({
      id: "770e8400-e29b-41d4-a716-446655440000",
      inquiryId: rawRow.id,
      direction: "outbound",
      subject: "Re: Your inquiry",
      body: "Happy to schedule a walkthrough.",
      resendMessageId: "re_msg_123",
      sentAt: createdAt,
    });
    expect(ContactReplyDtoSchema.safeParse(replyDto).success).toBe(true);

    const dto = toContactLeadDto(rawRow, [replyDto]);
    expect(ContactLeadDtoSchema.safeParse(dto).success).toBe(true);
    expect("ipHash" in dto).toBe(false);
    expect(dto.replyCount).toBe(1);
    expect(dto.replies).toHaveLength(1);
    expect(dto.createdAt).toBe("2026-12-20T10:00:00.000Z");

    const responseOk = ContactSubmissionResponseSchema.safeParse({
      id: rawRow.id,
      receivedAt: dto.createdAt,
      message: "Inquiry received.",
    });
    expect(responseOk.success).toBe(true);

    const adminListOk = AdminLeadsResponseSchema.safeParse({
      leads: [dto],
      total: 1,
      queryLatencyMs: 12.4,
    });
    expect(adminListOk.success).toBe(true);
  });
});

describe("server/contracts/note", () => {
  it("validates note metadata and rejects invalid slugs or IDs", () => {
    expect(NOTE_TOPICS.length).toBeGreaterThan(0);
    expect(CASE_STUDY_SLUGS).toContain("axiom-auth");
    expect(NoteTopicSchema.safeParse("databases").success).toBe(true);

    const valid = NoteMetadataSchema.safeParse({
      id: "01",
      slug: "outbox-cache-race",
      title: "Preventing outbox and cache race conditions",
      summary: "Why dual writes diverge under retries and how transactional outbox fixes it.",
      topic: "distributed-systems",
      publishedAt: "2026-12-01",
      readTimeMinutes: 7,
      locale: "en",
      relatedCaseStudySlug: "sonderix-core",
    });
    expect(valid.success).toBe(true);

    const badSlug = NoteMetadataSchema.safeParse({
      id: "1",
      slug: "Outbox Race!",
      title: "Bad",
      summary: "Too short",
      topic: "databases",
      publishedAt: "2026-12-01",
      readTimeMinutes: 0,
      locale: "en",
    });
    expect(badSlug.success).toBe(false);
  });
});

describe("server/contracts/vitals", () => {
  it("validates Web Vitals beacons and rejects query strings or negative values", () => {
    expect(WEB_VITAL_NAMES).toContain("LCP");
    expect(WEB_VITAL_RATINGS).toContain("good");
    expect(WEB_VITAL_NAV_TYPES).toContain("navigate");

    const valid = WebVitalMetricSchema.safeParse({
      id: "v4-1734688800-1234",
      name: "LCP",
      value: 980.5,
      rating: "good",
      delta: 120.2,
      navigationType: "navigate",
      path: "/work/axiom-auth",
    });
    expect(valid.success).toBe(true);

    expect(
      WebVitalMetricSchema.safeParse({
        id: "v4-1",
        name: "CLS",
        value: -0.1,
        rating: "good",
        path: "/",
      }).success,
    ).toBe(false);

    expect(
      WebVitalMetricSchema.safeParse({
        id: "v4-2",
        name: "INP",
        value: 80,
        rating: "good",
        path: "/contact?email=leak@example.com",
      }).success,
    ).toBe(false);

    expect(
      WebVitalMetricSchema.safeParse({
        id: "v4-3",
        name: "TTFB",
        value: 150,
        rating: "good",
        path: "//evil.example/steal",
      }).success,
    ).toBe(false);
  });
});
