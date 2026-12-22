import type { Metadata } from "next";
import BookingBand from "@/components/BookingBand";
import CaseArticle from "@/components/CaseArticle";
import CaseNav from "@/components/CaseNav";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import { collaborationBand, site } from "@/content/site";
import { caseNavLabel, caseStudies, workHero } from "@/content/work";
import { workBreadcrumbSchema, workPageSchema } from "@/lib/schema";
import { siteOgImage } from "@/lib/urls";

export const metadata: Metadata = {
  title: "Work",
  description: workHero.metaDescription,
  alternates: {
    canonical: "/work",
  },
  // Set per page: openGraph merges shallowly with the layout, which would
  // otherwise leave this page sharing the homepage's og:url and og:title.
  openGraph: {
    type: "website",
    url: "/work",
    siteName: site.name,
    locale: "en_US",
    images: [siteOgImage],
    title: "Work",
    description: workHero.metaDescription,
  },
};

/**
 * The portfolio (design: the work reference of 2026-12-18): the page hero,
 * the sticky jump-nav, one entry per role, and the home page's booking band
 * under its own Cal.com namespace (see `BookingBand`).
 */
export default function WorkPage() {
  return (
    <main id="main">
      <PageHero content={workHero} />
      <CaseNav
        label={caseNavLabel}
        items={caseStudies.map((c) => ({
          id: c.id,
          // "Equinet — by Mustad" → "Equinet" for the chip label
          label: c.name.split(/ — | · /)[0],
        }))}
      />
      <div className="wrap">
        {caseStudies.map((caseStudy, index) => (
          <CaseArticle key={caseStudy.id} caseStudy={caseStudy} index={index} />
        ))}
      </div>
      <BookingBand content={collaborationBand} namespace="work" />
      <JsonLd data={workBreadcrumbSchema} />
      <JsonLd data={workPageSchema} />
    </main>
  );
}
