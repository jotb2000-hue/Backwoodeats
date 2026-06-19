import type { Metadata } from "next";
import { PageHero } from "@/components/shared/page-hero";
import { GalleryGrid } from "@/components/sections/gallery-grid";
import { CtaBand } from "@/components/sections/cta-band";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Food Gallery — A Look at the Backwoodeats Kitchen",
  description: `Browse the Backwoodeats food gallery: burgers, wings, loaded fries, chicken alfredo, and quesadillas made fresh in ${site.city}, ${site.stateAbbr}.`,
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title={
          <>
            Straight from the{" "}
            <span className="text-gradient">Backwoodeats</span> kitchen
          </>
        }
        description="Filter by category and tap any photo to open it full-size. Real plates, real cravings."
      />

      <section className="section-pad pt-4">
        <div className="container-wide">
          <GalleryGrid filterable />
        </div>
      </section>

      <CtaBand
        headline="Seeing is craving."
        sub="Don't just look — taste it. Send us a DM on Instagram and we'll have it ready."
      />
    </>
  );
}
