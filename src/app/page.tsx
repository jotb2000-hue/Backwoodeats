import { Hero } from "@/components/sections/hero";
import { FeaturedFavorites } from "@/components/sections/featured-favorites";
import { WhyChoose } from "@/components/sections/why-choose";
import { HowItWorks } from "@/components/sections/how-it-works";
import { GalleryPreview } from "@/components/sections/gallery-preview";
import { Reviews } from "@/components/sections/reviews";
import { HoursBanner } from "@/components/sections/hours-banner";
import { CtaBand } from "@/components/sections/cta-band";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedFavorites />
      <WhyChoose />
      <HowItWorks />
      <GalleryPreview />
      <Reviews />
      <HoursBanner />
      <CtaBand />
    </>
  );
}
