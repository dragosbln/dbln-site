import type { Metadata } from "next";
import BookingBand from "@/components/BookingBand";
import Hero from "@/components/Hero";
import JsonLd from "@/components/JsonLd";
import Engagements from "@/components/pages/home/Engagements";
import Review from "@/components/Review";
import Testimonials from "@/components/Testimonials";
import Work from "@/components/Work";
import Writing from "@/components/Writing";
import { collaborationBand, site } from "@/content/site";
import { homeServiceSchema } from "@/lib/schema";
import { homeOgImage } from "@/lib/urls";

// Title, description and robots (index, follow) come from the root layout:
// the home page is the site's default page. The social card is this page's
// own (homeOgImage), so og and twitter are set here in full: each block
// replaces the layout's wholesale, and the layout keeps the site-wide card
// for pages without one.
export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.name,
    title: site.title,
    description: site.description,
    locale: "en_US",
    images: [homeOgImage],
  },
  twitter: {
    card: "summary_large_image",
    images: [homeOgImage.url],
  },
};

/**
 * The home page (design: the landing reference of 2026-12-17): the hero with
 * the technical-profile rail, how I engage, selected work, testimonials,
 * writing, the AI Reliability Review at a glance, and the booking band with
 * the click-to-load calendar.
 */
export default function Home() {
  return (
    <main id="main">
      <Hero />
      <Engagements />
      <Work />
      <Testimonials />
      <Writing />
      <Review />
      <BookingBand content={collaborationBand} namespace="home" />
      <JsonLd data={homeServiceSchema} />
    </main>
  );
}
