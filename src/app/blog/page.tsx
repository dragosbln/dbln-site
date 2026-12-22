import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import PostList from "@/components/PostList";
import { blogHero } from "@/content/blog";
import { cards } from "@/content/social";
import { pageMetadata } from "@/lib/metadata";
import { getPosts } from "@/lib/posts";
import { blogBreadcrumbSchema } from "@/lib/schema";

export const metadata = pageMetadata({
  path: "/blog",
  title: "Software Architecture & AI Reliability",
  description: blogHero.metaDescription,
  image: cards.writing,
});

export default function BlogPage() {
  return (
    <main id="main">
      <PageHero content={blogHero} />
      <PostList posts={getPosts()} />
      <JsonLd data={blogBreadcrumbSchema} />
    </main>
  );
}
