import React from "react";
import Head from "next/head";

export const SITE_URL = "https://ramialhussein-web.vercel.app";
const SITE_NAME = "Rami Alhussein";
const DEFAULT_DESCRIPTION =
  "Senior Software Engineer at JPMorgan Chase building high-volume authentication platforms — FIDO credentials, Kafka pipelines, and AI-powered systems serving millions of customers.";

// Static, compile-time constant — no user input flows into this JSON-LD.
const PERSON_JSON_LD = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Rami Alhussein",
  jobTitle: "Senior Software Engineer",
  worksFor: { "@type": "Organization", name: "JPMorgan Chase" },
  url: SITE_URL,
  sameAs: [
    "https://github.com/Alhusseinr",
    "https://www.linkedin.com/in/rami-alhussein/",
  ],
  knowsAbout: [
    "Authentication Systems",
    "Java",
    "Spring Boot",
    "Apache Kafka",
    "AWS",
    "Microservices",
  ],
});

interface SeoProps {
  title?: string;
  description?: string;
  path?: string;
}

export function Seo({
  title,
  description = DEFAULT_DESCRIPTION,
  path = "/",
}: SeoProps): React.ReactElement {
  const fullTitle = title
    ? `${title} · ${SITE_NAME}`
    : `${SITE_NAME} — Senior Software Engineer`;
  const canonical = `${SITE_URL}${path}`;
  const ogImage = `${SITE_URL}/og.png`;

  return (
    <Head>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />
      <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      <link rel="alternate icon" href="/favicon.ico" />

      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />

      <script type="application/ld+json">{PERSON_JSON_LD}</script>
    </Head>
  );
}
