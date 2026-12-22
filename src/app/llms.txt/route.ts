import { blogHero } from "@/content/blog";
import {
  anchors,
  customerOperationsPath,
  deliverables,
  hero as customerOperationsHero,
  process,
} from "@/content/customerOperations";
import { collaborationBand, hero, kept, site } from "@/content/site";
import { caseStudies, workHero } from "@/content/work";
import { getPosts } from "@/lib/posts";
import { postUrl } from "@/lib/urls";

// Static reading guide in the llms.txt format (https://llmstxt.org): the H1,
// a blockquote, free text, then H2 sections that hold link lists. Parsers of
// the format read a list line as `- [name](url): notes`, so every entry
// under an H2 is a link, its notes follow a colon, and the headings stay
// plain text. Rows without a link belong above the first H2.
// scripts/check-metadata.mts needs every indexable page linked from here.
export const dynamic = "force-static";

/** One entry of a link list. */
function entry(label: string, url: string, notes?: string) {
  return notes ? `- [${label}](${url}): ${notes}` : `- [${label}](${url})`;
}

export function GET() {
  const profile = hero.profile.rows
    .map((row) => `- ${row.label}: ${row.primary} · ${row.secondary}`)
    .join("\n");

  const cases = caseStudies
    .map((item) =>
      entry(
        item.name,
        `${site.url}/work#${item.id}`,
        `${item.role}, ${item.period}. ${item.metaDescription}`,
      ),
    )
    .join("\n");

  // The review's lines come from the page's own sections, so they change
  // with the offer.
  const reviewUrl = `${site.url}${customerOperationsPath}`;
  const phases = process.phases.map((phase) => phase.title).join(", ");
  const documents = deliverables.items.map((item) => item.title).join("; ");

  const articles = getPosts()
    .map((post) => entry(post.title, postUrl(post.slug), post.metaDescription ?? post.excerpt))
    .join("\n");

  const body = `# ${site.name}

> ${site.alternateName} · ${site.role} · ${site.location}

${collaborationBand.body.join(" ")}

${profile}

## Profile and contact

${entry("Background and engagements", site.url, hero.lede)}
${entry("Contact", `${site.url}/#contact`, `${site.email} · ${site.company}`)}

## Engineering portfolio

${entry("Case studies", `${site.url}/work`, workHero.metaDescription)}
${cases}

## AI reliability and agent evaluation

${entry(customerOperationsHero.pageTitle, reviewUrl, customerOperationsHero.metaDescription)}
${entry(process.title, `${reviewUrl}#${anchors.process}`, `${process.aside}. ${phases}.`)}
${entry(deliverables.title, `${reviewUrl}#${anchors.deliverables}`, `${documents}. ${deliverables.aside}.`)}
${entry(kept.label, kept.href, kept.summary)}
${entry(kept.evaluations.label, kept.evaluations.href, kept.evaluations.summary)}

## Writing

Each article also has a Markdown version at the same URL with ".md" appended. Its frontmatter identifies the author and canonical HTML page.

${entry("All articles", `${site.url}/blog`, blogHero.metaDescription)}
${articles}

## Profiles and resources

${entry("LinkedIn", site.socials.linkedin)}
${entry("GitHub", site.socials.github)}
${entry("dev.to", site.socials.devto)}
${entry("X", site.socials.x)}
${entry("RSS", `${site.url}/feed.xml`)}
${entry("Privacy notice", `${site.url}/privacy`)}
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
