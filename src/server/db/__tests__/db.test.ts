import { getTableColumns, getTableName } from "drizzle-orm";
import { afterEach, describe, expect, it } from "vitest";
import { type AppDatabase, createDbClient } from "@/server/db/client";
import {
  type ContactInquiryRow,
  contactInquiries,
  type NewContactInquiryRow,
} from "@/server/db/schema/contact";
import { resetServerEnvCache } from "@/server/env";
import { AppError } from "@/server/errors";

afterEach(() => {
  resetServerEnvCache();
});

describe("server/db/schema/contact", () => {
  it("defines contact_inquiries with expected columns and row types", () => {
    expect(getTableName(contactInquiries)).toBe("contact_inquiries");
    const columnNames = Object.keys(getTableColumns(contactInquiries));
    expect(columnNames).toEqual([
      "id",
      "name",
      "email",
      "message",
      "locale",
      "ipHash",
      "createdAt",
      "expiresAt",
    ]);

    const sampleInsert: NewContactInquiryRow = {
      name: "Hannah Brooks",
      email: "hannah@example.com",
      message: "Checking schema insert type contract.",
      locale: "en",
      ipHash: "a".repeat(64),
    };
    const sampleSelect: ContactInquiryRow = {
      ...sampleInsert,
      id: "550e8400-e29b-41d4-a716-446655440000",
      locale: "en",
      readAt: null,
      createdAt: new Date("2026-12-20T10:00:00.000Z"),
      expiresAt: new Date("2027-03-20T10:00:00.000Z"),
    };
    expect(sampleSelect.ipHash).toHaveLength(64);
  });
});

describe("server/db/client", () => {
  it("fails closed with AppError 500 when DATABASE_URL is missing or empty", () => {
    expect(() => createDbClient()).toThrow(AppError);
    expect(() => createDbClient("   ")).toThrow(AppError);
  });

  it("fails closed without echoing secret values on invalid DATABASE_URL", () => {
    const canary = "canary-never-echo-db-password";
    let caught: unknown;
    try {
      createDbClient(`mysql://admin:${canary}@example.invalid/db`);
    } catch (error) {
      caught = error;
    }

    expect(caught).toBeInstanceOf(AppError);
    if (caught instanceof AppError) {
      expect(caught.status).toBe(500);
      expect(caught.code).toBe("DB_CONFIG_ERROR");
      expect(caught.message).not.toContain(canary);
      expect(caught.publicDetail).not.toContain(canary);
    }

    expect(() => createDbClient("postgresql://")).toThrow(AppError);
  });

  it("returns a typed Drizzle Neon HTTP client for valid postgres URLs", () => {
    const db: AppDatabase = createDbClient("postgresql://example.invalid/portfolio");
    expect(db.query.contactInquiries).toBeDefined();
  });
});
