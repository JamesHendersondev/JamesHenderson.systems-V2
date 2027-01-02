CREATE TABLE "contact_replies" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"inquiry_id" uuid NOT NULL,
	"direction" varchar(16) DEFAULT 'outbound' NOT NULL,
	"subject" varchar(200) NOT NULL,
	"body" text NOT NULL,
	"resend_message_id" varchar(120),
	"sent_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "contact_replies_direction_check" CHECK ("contact_replies"."direction" in ('outbound', 'inbound')),
	CONSTRAINT "contact_replies_body_len_check" CHECK (char_length("contact_replies"."body") <= 10000)
);
--> statement-breakpoint
ALTER TABLE "contact_replies" ADD CONSTRAINT "contact_replies_inquiry_id_contact_inquiries_id_fk" FOREIGN KEY ("inquiry_id") REFERENCES "public"."contact_inquiries"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "contact_replies_inquiry_id_sent_at_idx" ON "contact_replies" USING btree ("inquiry_id","sent_at");