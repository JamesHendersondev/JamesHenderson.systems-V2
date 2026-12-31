import { desc } from "drizzle-orm";
import { featuredProjects } from "@/config/projects";
import { getSiteUrl, siteConfig } from "@/config/site";
import { createDbClient } from "@/server/db/client";
import { notes } from "@/server/db/schema/note";

export const dynamic = "force-dynamic";

export const GET = async (): Promise<Response> => {
  const siteUrl = getSiteUrl();
  const origin = siteUrl?.origin ?? "https://jameshendersondev.com";

  let publishedNotes: readonly {
    readonly slug: string;
    readonly titleEn: string;
  }[] = [];
  try {
    const db = createDbClient();
    publishedNotes = await db
      .select({ slug: notes.slug, titleEn: notes.titleEn })
      .from(notes)
      .orderBy(desc(notes.publishedAt))
      .limit(10);
  } catch {
    publishedNotes = [];
  }

  const projectLines = featuredProjects
    .map(
      (p) =>
        `- [${p.name}](${origin}/work/${p.slug}): ${p.stackSummary} (${p.testSummary}) · Source: ${p.repoUrl}`,
    )
    .join("\n");

  const notesLines =
    publishedNotes.length > 0
      ? publishedNotes.map((n) => `- [${n.titleEn}](${origin}/notes/${n.slug})`).join("\n")
      : // biome-ignore lint/suspicious/noTemplateCurlyInString: it's okay for here bvz we replace it
        "- [Research Notes Index](${origin}/notes): Technical implementation logs covering distributed systems and security";

  const content = [
    `# ${siteConfig.name}`,
    "",
    `> ${siteConfig.description}`,
    "",
    "## Profile",
    `- Role: ${siteConfig.role}`,
    `- Location: ${siteConfig.location} (${siteConfig.timezoneDisplay}, reliable EU/UK afternoon overlap)`,
    `- Availability: Open to full-time remote engineering roles worldwide`,
    `- Contact: ${siteConfig.email}`,
    `- Public Profiles: ${siteConfig.links.github} · ${siteConfig.links.linkedin}`,
    "",
    "## Featured Software Projects (Public Source & Verified Tests)",
    projectLines,
    "",
    "## Engineering Monographs & Failure-Mode Notes",
    notesLines,
    "",
    "## Key Pages",
    `- [Home](${origin}/): Primary portfolio, technical approach, and inquiry channel`,
    `- [Selected Work](${origin}/work): All public case studies and test summaries`,
    `- [Delivery Process](${origin}/process): 4-stage engagement model and verified guarantees`,
    `- [About](${origin}/about): Engineering background, principles, and verified credentials`,
    `- [Contact](${origin}/contact): Direct verified contact inquiry sheet (<24h response SLA)`,
  ].join("\n");

  return new Response(content, {
    status: 200,
    headers: {
      "content-type": "text/plain; charset=utf-8",
      "cache-control": "public, max-age=3600, stale-while-revalidate=86400",
    },
  });
};
