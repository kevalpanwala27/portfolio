import { links } from "@/content/links";
import { city, jobTitle, siteDescription, siteName, siteUrl } from "@/lib/site";

// schema.org Person for search engines. No phone number, and no address beyond the city.
const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteName,
  jobTitle,
  description: siteDescription,
  url: siteUrl,
  email: links.email,
  address: { "@type": "PostalAddress", addressLocality: city, addressCountry: "IN" },
  worksFor: { "@type": "Organization", name: "NutriScan" },
  sameAs: [links.linkedin, links.github, links.x],
};

export function PersonJsonLd() {
  // "<" is escaped so the JSON can never close the script tag
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }} />;
}
