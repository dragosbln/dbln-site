import BookingBand from "@/components/BookingBand";
import CaseArticle from "@/components/CaseArticle";
import CaseNav from "@/components/CaseNav";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import { collaborationBand } from "@/content/site";
import { caseNavLabel, caseStudies, workHero } from "@/content/work";
import { cards } from "@/content/social";
import { pageMetadata } from "@/lib/metadata";
import { workBreadcrumbSchema, workPageSchema } from "@/lib/schema";

export const metadata = pageMetadata({
  path: "/work",
  title: "Software Engineering & Architecture Portfolio",
  description: workHero.metaDescription,
  image: cards.work,
});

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
