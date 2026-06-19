import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { GalleryGrid } from "./gallery-grid";
import { galleryItems } from "@/lib/menu";

export function GalleryPreview() {
  return (
    <section className="section-pad bg-charcoal-deep/40">
      <div className="container-wide">
        <SectionHeading
          eyebrow="Food Gallery"
          title={
            <>
              Eat with <span className="text-gradient">your eyes</span> first
            </>
          }
          description="A taste of what's coming out of the Backwoodeats kitchen. Tap any photo to open it."
        />

        <Reveal className="mt-12">
          <GalleryGrid items={galleryItems.slice(0, 8)} />
        </Reveal>

        <Reveal className="mt-10 flex justify-center">
          <Link
            href="/gallery"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-6 py-3 text-sm font-semibold text-cream transition-colors hover:border-ember/50 hover:text-ember-soft"
          >
            View full gallery <ArrowUpRight className="h-4 w-4" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
