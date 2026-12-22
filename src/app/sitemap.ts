import type { MetadataRoute } from "next";
import { blogUpdated } from "@/content/blog";
import { customerOperationsPath } from "@/content/customerOperations";
import { privacy } from "@/content/privacy";
import { site, writing } from "@/content/site";
import type { Post } from "@/content/types";
import { getPosts } from "@/lib/posts";
import { postUrl } from "@/lib/urls";

export const dynamic = "force-static";

// Bump only for substantive changes to the page itself. Builds, deploys and
// checkout times say nothing about when the content changed.
const updated = {
  home: "2026-12-20",
  work: "2026-12-20",
  customerOperations: "2026-12-20",
};

// The home page only shows the featured posts. The writing index shows all
// posts. ISO dates sort chronologically, including when there are no posts.
function listingDate(pageDate: string, posts: Post[]) {
  return posts.reduce((latest, post) => {
    const date = post.updated ?? post.date;
    return date > latest ? date : latest;
  }, pageDate);
}

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getPosts();
  return [
    {
      url: site.url,
      lastModified: listingDate(updated.home, posts.slice(0, writing.featuredCount)),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${site.url}/work`,
      lastModified: updated.work,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${site.url}${customerOperationsPath}`,
      lastModified: updated.customerOperations,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${site.url}/blog`,
      lastModified: listingDate(blogUpdated, posts),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...posts.map((post) => ({
      url: postUrl(post.slug),
      lastModified: post.updated ?? post.date,
      changeFrequency: "yearly" as const,
      priority: 0.7,
    })),
    {
      url: `${site.url}/privacy`,
      lastModified: privacy.updated,
      changeFrequency: "yearly",
      priority: 0.2,
    },
  ];
}
