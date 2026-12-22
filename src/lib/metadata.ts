import type { Metadata } from "next";
import { site } from "@/content/site";
import type { Post } from "@/content/types";
import { articleCardTitle } from "@/lib/cardTitle";
import { coverOgImage, postPath } from "@/lib/urls";

type Page = {
  path: string;
  /** The search title. The layout's template adds the site name on inner pages. */
  title: string;
  /** The title on the share card. Defaults to the search title with the site name. */
  cardTitle?: string;
  description: string;
  image: { url: string; alt: string };
};

const account = `@${new URL(site.socials.x).pathname.split("/")[1]}`;

// Next replaces entire nested metadata blocks. Emit both cards together so
// a route can never inherit a different image, URL or title on X.
export function pageMetadata({ path, title, cardTitle, description, image }: Page, post?: Post): Metadata {
  const socialTitle = cardTitle ?? (path === "/" ? title : `${title} — ${site.name}`);
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      ...(post
        ? {
            type: "article" as const,
            publishedTime: `${post.date}T00:00:00.000Z`,
            modifiedTime: `${post.updated ?? post.date}T00:00:00.000Z`,
            authors: [site.url],
            tags: post.tags,
          }
        : { type: "website" as const }),
      url: path,
      siteName: site.name,
      locale: "en_US",
      title: socialTitle,
      description,
      images: [{ ...image, type: "image/png", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      site: account,
      creator: account,
      title: socialTitle,
      description,
      images: [image.url],
    },
    other: { "twitter:image:alt": image.alt },
  };
}

export function articleMetadata(post: Post): Metadata {
  return pageMetadata(
    {
      path: postPath(post.slug),
      title: post.metaTitle ?? post.title,
      cardTitle: articleCardTitle(post),
      description: post.metaDescription ?? post.excerpt,
      image: { url: coverOgImage(post.cover), alt: post.coverAlt },
    },
    post,
  );
}
