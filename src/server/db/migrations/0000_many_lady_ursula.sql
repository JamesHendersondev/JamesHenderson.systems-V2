CREATE TABLE "contact_inquiries" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"name" varchar(120) NOT NULL,
	"email" varchar(254) NOT NULL,
	"message" text NOT NULL,
	"locale" varchar(2) DEFAULT 'en' NOT NULL,
	"ip_hash" varchar(64) NOT NULL,
	"read_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"expires_at" timestamp with time zone DEFAULT now() + interval '90 days' NOT NULL,
	CONSTRAINT "contact_inquiries_locale_check" CHECK ("contact_inquiries"."locale" in ('en', 'de')),
	CONSTRAINT "contact_inquiries_ip_hash_hex_check" CHECK ("contact_inquiries"."ip_hash" ~ '^[0-9a-f]{64}$'),
	CONSTRAINT "contact_inquiries_message_len_check" CHECK (char_length("contact_inquiries"."message") <= 5000)
);
--> statement-breakpoint
CREATE TABLE "notes" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"slug" varchar(120) NOT NULL,
	"topic" varchar(40) NOT NULL,
	"title_en" varchar(160) NOT NULL,
	"title_de" varchar(160) NOT NULL,
	"summary_en" varchar(320) NOT NULL,
	"summary_de" varchar(320) NOT NULL,
	"p1_en" text NOT NULL,
	"p1_de" text NOT NULL,
	"p2_en" text NOT NULL,
	"p2_de" text NOT NULL,
	"sidenote_en" text,
	"sidenote_de" text,
	"code_snippet" text,
	"code_filename" varchar(80),
	"code_lang" varchar(20) DEFAULT 'typescript',
	"read_time_minutes" integer DEFAULT 5 NOT NULL,
	"related_case_study_slug" varchar(60),
	"published_at" varchar(10) NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "notes_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
CREATE INDEX "contact_inquiries_created_at_desc_idx" ON "contact_inquiries" USING btree ("created_at" DESC NULLS LAST);--> statement-breakpoint
CREATE INDEX "contact_inquiries_expires_at_idx" ON "contact_inquiries" USING btree ("expires_at");