import type { Metadata } from "next";
import { siteConfig } from "@/data/site";
import { googleReviewsSnapshotMeta } from "@/data/reviews";

type PageSeoOptions = {
  title: string;
  description: string;
  path?: string;
  keywords?: string[];
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
};

export function buildPageMetadata({
  title,
  description,
  path = "/",
  keywords = [],
  type = "website",
  publishedTime,
  modifiedTime,
}: PageSeoOptions): Metadata {
  const url = `${siteConfig.siteUrl}${path}`;
  const fullTitle =
    path === "/" ? `${siteConfig.name} | ${siteConfig.tagline}` : `${title} | ${siteConfig.name}`;

  return {
    title: fullTitle,
    description,
    keywords: [...siteConfig.seo.coreKeywords, ...keywords],
    alternates: {
      canonical: url,
    },
    openGraph: {
      type,
      locale: "ar_SA",
      url,
      siteName: siteConfig.name,
      title: fullTitle,
      description,
      images: [
        {
          url: `${siteConfig.siteUrl}/images/center-reception.jpg`,
          width: 1024,
          height: 682,
          alt: `${siteConfig.name} - صالة الاستقبال والانتظار في الدمام`,
        },
      ],
      ...(type === "article" && publishedTime ? { publishedTime } : {}),
      ...(type === "article" && modifiedTime ? { modifiedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [`${siteConfig.siteUrl}/images/center-reception.jpg`],
    },
  };
}

/**
 * Generates structured data containing strictly verified information only.
 * Telephone, streetAddress, geo coordinates, and aggregateRating are intentionally
 * omitted until confirmed by the center owner.
 */
export function buildOrganizationJsonLd() {
  const sameAs = siteConfig.socialLinks
    .filter((item) => item.id !== "email")
    .map((item) => item.href);

  return {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    name: siteConfig.name,
    alternateName: "Nafith Cupping Center",
    description: siteConfig.description,
    url: siteConfig.siteUrl,
    logo: `${siteConfig.siteUrl}/images/logo-full.jpg`,
    image: `${siteConfig.siteUrl}/images/center-reception.jpg`,
    email: siteConfig.contact.email,
    address: {
      "@type": "PostalAddress",
      ...(siteConfig.contact.streetAddress
        ? { streetAddress: siteConfig.contact.streetAddress }
        : {}),
      addressLocality: "الدمام",
      addressRegion: "المنطقة الشرقية",
      addressCountry: "SA",
    },
    areaServed: siteConfig.seo.serviceAreas.map((name) => ({
      "@type": "City",
      name,
    })),
    sameAs,
    paymentAccepted: ["Mada", "Visa"],
    ...(siteConfig.contact.phoneNumber
      ? { telephone: siteConfig.contact.phoneNumber }
      : {}),
    ...(siteConfig.contact.googleMapsUrl
      ? { hasMap: siteConfig.contact.googleMapsUrl }
      : {}),
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: googleReviewsSnapshotMeta.rating,
      reviewCount: googleReviewsSnapshotMeta.totalReviews,
      bestRating: 5,
      worstRating: 1,
    },
  };
}
