import { customerOperationsPath, hero as customerOperationsHero } from "@/content/customerOperations";
import { engagements, site } from "@/content/site";
import type { Post, Question } from "@/content/types";
import { caseStudies, workHero } from "@/content/work";
import { coverOgImage, postUrl } from "@/lib/urls";

// Each page links back to the same Person and WebSite nodes in the layout.
// Keep name and URL on author references for standalone article readers.
const author = {
  "@type": "Person",
  "@id": `${site.url}/#person`,
  name: site.name,
  url: site.url,
};
const webSite = { "@id": `${site.url}/#website` };

export const personSchema = {
  "@context": "https://schema.org",
  ...author,
  alternateName: site.alternateName,
  jobTitle: site.role,
  description: site.description,
  image: `${site.url}${site.portrait}`,
  email: `mailto:${site.email}`,
  worksFor: {
    "@type": "Organization",
    name: site.company,
    alternateName: site.companyShort,
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: site.locality,
    addressCountry: site.countryCode,
  },
  sameAs: Object.values(site.socials),
  knowsAbout: [
    "Software architecture",
    "Backend engineering",
    "Enterprise modernization",
    "Microservices",
    "System design",
    "Technical leadership",
    "TypeScript",
    "Node.js",
    "Next.js",
    "React Native",
    "AWS",
    "Google Cloud Platform",
    "PostgreSQL",
    "Event-driven systems",
    "Authentication and security",
    "Observability",
    "AI integrations",
    "AI agents",
    "LLM applications",
    "Retrieval-augmented generation",
    "Agent tracing and evaluation",
    "AI reliability reviews",
  ],
};

export const webSiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  ...webSite,
  url: site.url,
  name: site.name,
  description: site.description,
  inLanguage: "en",
  publisher: author,
};

// Strip the inline link and emphasis syntax rendered by richText().
function plainText(text: string) {
  return text.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*/g, "");
}

const reviewType = "AI reliability review";

// The three engagement formats are visible on the home page. The review
// references the same Service as its detail page, which supplies the full
// name and description. The other services share the engagement section.
export const homePageSchema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": `${site.url}/#profile`,
  name: site.title,
  description: site.description,
  url: site.url,
  inLanguage: "en",
  isPartOf: webSite,
  mainEntity: author,
  mentions: engagements.items.map((item) => {
    const isReview = item.id === "C";
    const url = isReview ? `${site.url}${customerOperationsPath}` : `${site.url}/#engage`;
    return {
      "@type": "Service",
      "@id": isReview ? `${url}#service` : `${site.url}/#service-${item.id}`,
      url,
      provider: author,
      name: isReview ? customerOperationsHero.pageTitle : item.title,
      serviceType: isReview ? reviewType : item.title,
      ...(isReview ? { alternateName: item.title } : { description: plainText(item.body) }),
    };
  }),
};

const workUrl = `${site.url}/work`;

// The portfolio is one page. Case URLs point at the actual article anchors,
// never at standalone pages or employment records inferred from client work.
export const workPageSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": workUrl,
  url: workUrl,
  name: plainText(workHero.title),
  description: workHero.metaDescription,
  inLanguage: "en",
  isPartOf: webSite,
  author,
  mainEntity: {
    "@type": "ItemList",
    numberOfItems: caseStudies.length,
    itemListElement: caseStudies.map((entry, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "CreativeWork",
        "@id": `${workUrl}#${entry.id}`,
        url: `${workUrl}#${entry.id}`,
        name: entry.name,
        description: `${entry.role} (${entry.period}). ${entry.metaDescription}`,
        keywords: entry.stack,
        author,
      },
    })),
  },
};

// Home is spelled `site.url` (no trailing slash) everywhere: canonical,
// og:url, sitemap and breadcrumbs must agree on one form.
export const workBreadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: site.url },
    { "@type": "ListItem", position: 2, name: "Work", item: workUrl },
  ],
};

export const blogBreadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: site.url },
    { "@type": "ListItem", position: 2, name: "Writing", item: `${site.url}/blog` },
  ],
};

export const privacyBreadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: site.url },
    {
      "@type": "ListItem",
      position: 2,
      name: "Privacy Notice",
      item: `${site.url}/privacy`,
    },
  ],
};

export function offerBreadcrumbSchema(path: string, name: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      { "@type": "ListItem", position: 2, name, item: `${site.url}${path}` },
    ],
  };
}

export function offerServiceSchema(path: string, name: string, description: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${site.url}${path}#service`,
    name,
    description,
    url: `${site.url}${path}`,
    provider: author,
    serviceType: reviewType,
  };
}

export function faqPageSchema(items: Question[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

export function postBreadcrumbSchema(post: Post) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      { "@type": "ListItem", position: 2, name: "Writing", item: `${site.url}/blog` },
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
        item: postUrl(post.slug),
      },
    ],
  };
}

// Both articles describe Kept and link to its implementation. Keep the
// software separate from the author's profiles and commercial engagements.
const keptArticles = new Set([
  "5-rules-for-building-reliable-ai-agents",
  "building-an-ai-agent-observability-first",
]);

export function techArticleSchema(post: Post) {
  return {
    "@context": "https://schema.org",
    // BlogPosting keeps Google Article rich-result eligibility (TechArticle
    // alone is outside its supported set); TechArticle keeps the precision.
    "@type": ["TechArticle", "BlogPosting"],
    "@id": `${postUrl(post.slug)}#article`,
    headline: post.title,
    description: post.metaDescription ?? post.excerpt,
    url: postUrl(post.slug),
    mainEntityOfPage: { "@type": "WebPage", "@id": postUrl(post.slug) },
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    keywords: post.tags.join(", "),
    image: `${site.url}${coverOgImage(post.cover)}`,
    inLanguage: "en",
    author,
    publisher: author,
    isPartOf: webSite,
    ...(keptArticles.has(post.slug) && {
      mentions: {
        "@type": "SoftwareSourceCode",
        "@id": site.kept,
        name: "Kept",
        codeRepository: site.kept,
        programmingLanguage: "TypeScript",
        author,
      },
    }),
    // cross-posts that declare this page canonical: same work, other homes
    ...(post.syndication.length > 0 ? { sameAs: post.syndication } : {}),
  };
}
