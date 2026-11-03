import Hero from "@/components/site/hero";
import Work from "@/components/site/work";
import Services from "@/components/site/services";
import About from "@/components/site/about";
import Faq from "@/components/site/faq";
import Contact from "@/components/site/contact";
import { SITE } from "@/lib/data";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE.name,
  url: SITE.url,
  email: `mailto:${SITE.email}`,
  jobTitle: "Freelance Web Developer",
  address: { "@type": "PostalAddress", addressCountry: "IN" },
  sameAs: [SITE.github, SITE.linkedin],
  knowsAbout: [
    "Shopify",
    "WordPress",
    "WooCommerce",
    "React",
    "Next.js",
    "Angular",
    "TypeScript",
    "Web performance",
    "Technical SEO",
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <Hero />
      <Work />
      <Services />
      <About />
      <Faq />
      <Contact />
    </>
  );
}
