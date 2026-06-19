import { Instagram, Phone } from "lucide-react";
import { Reveal } from "@/components/shared/reveal";
import { buttonVariants } from "@/components/ui/button";
import { ORDER_CTA, site } from "@/lib/site";

/**
 * Final conversion band, reused across the bottom of most pages.
 */
export function CtaBand({
  headline = "Hungry? We've Got You Covered.",
  sub = `Fresh, hot, and made to order. Send us a DM on Instagram and we'll have it ready for pickup in ${site.city}.`,
}: {
  headline?: string;
  sub?: string;
}) {
  return (
    <section className="section-pad">
      <div className="container-wide">
        <Reveal className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-charcoal-soft px-6 py-16 text-center sm:px-12 sm:py-20">
          {/* glow accents */}
          <div className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-ember/25 blur-[100px]" />
          <div className="pointer-events-none absolute -bottom-24 -right-16 h-64 w-64 rounded-full bg-gold/20 blur-[100px]" />

          <span className="eyebrow mb-5 justify-center">Late-Night, Made Easy</span>
          <h2 className="mx-auto max-w-2xl text-balance text-3xl font-bold leading-[1.1] sm:text-5xl">
            {headline}
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-pretty text-muted-foreground sm:text-lg">
            {sub}
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={site.orderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ variant: "primary", size: "lg" })}
            >
              <Instagram className="h-5 w-5" />
              {ORDER_CTA}
            </a>
            <a
              href={site.phoneHref}
              className={buttonVariants({ variant: "outline", size: "lg" })}
            >
              <Phone className="h-5 w-5" />
              {site.phone}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
