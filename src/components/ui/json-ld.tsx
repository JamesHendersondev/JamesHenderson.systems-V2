import { serializeJsonLd } from "@/lib/seo";

interface JsonLdProps {
  readonly data: unknown;
}

const JsonLd = ({ data }: JsonLdProps) => (
  <script
    type="application/ld+json"
    // biome-ignore lint/security/noDangerouslySetInnerHtml: serializeJsonLd escapes '<' as \u003c on trusted Schema.org JSON-LD objects.
    dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
  />
);

export { JsonLd };
