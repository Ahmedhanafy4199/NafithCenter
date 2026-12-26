import { HeroSection } from "@/features/home/hero-section";
import { BrandMarquee } from "@/components/shared/brand-marquee";
import { AboutPreview } from "@/features/home/about-preview";
import { ServicesPreview } from "@/features/home/services-preview";
import { WhyChooseUs } from "@/features/home/why-choose-us";
import { CenterGalleryClient } from "@/features/home/center-gallery-client";
import { VisionGoals } from "@/features/home/vision-goals";
import { ReviewsPreview } from "@/features/home/reviews-preview";
import { LatestArticles } from "@/features/home/latest-articles";
import { HoursAndLocation } from "@/features/home/hours-and-location";
import { galleryImages } from "@/data/gallery";
import { buildPageMetadata } from "@/utils/seo";
import { siteConfig } from "@/data/site";

export const revalidate = 21600;

export const metadata = buildPageMetadata({
  title: `${siteConfig.name} | ${siteConfig.tagline}`,
  description: siteConfig.description,
  path: "/",
  keywords: [
    "مركز حجامة الدمام",
    "أفضل مركز حجامة",
    "الحجامة في الدمام والخبر والظهران",
    "الحجامة النسائية",
  ],
});

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <BrandMarquee />
      <AboutPreview />
      <ServicesPreview />
      <WhyChooseUs />
      <CenterGalleryClient images={galleryImages} />
      <VisionGoals />
      {/* <ReviewsPreview /> */}
      <LatestArticles />
      <HoursAndLocation />
    </>
  );
}
