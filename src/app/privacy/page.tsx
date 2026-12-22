import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import PrivacyNotice from "@/components/PrivacyNotice";
import { privacy } from "@/content/privacy";
import { cards } from "@/content/social";
import { pageMetadata } from "@/lib/metadata";
import { privacyBreadcrumbSchema } from "@/lib/schema";

export const metadata = pageMetadata({
  path: "/privacy",
  title: "Privacy Notice",
  description: privacy.hero.metaDescription,
  image: cards.site,
});

export default function PrivacyPage() {
  return (
    <main id="main">
      <PageHero content={privacy.hero} />
      <PrivacyNotice />
      <JsonLd data={privacyBreadcrumbSchema} />
    </main>
  );
}
