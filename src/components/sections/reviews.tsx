import { Instagram, Quote, Star } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { site } from "@/lib/site";

/**
 * Review cards. Pre-seeded with realistic placeholder testimonials that are
 * clearly marked, ready to be swapped for real customer quotes.
 */
const reviews = [
  {
    name: "Customer Review",
    handle: "Coming soon",
    quote:
      "The loaded fries are unreal — you can tell the potatoes are actually fresh. Best late-night food in Starkville, hands down.",
  },
  {
    name: "Customer Review",
    handle: "Coming soon",
    quote:
      "Ordered through Instagram, got a quick reply, and the food was hot and ready for pickup. Wings were perfectly crispy.",
  },
  {
    name: "Customer Review",
    handle: "Coming soon",
    quote:
      "Chicken alfredo at midnight that tastes homemade? Backwoodeats is the move every single weekend.",
  },
];

export function Reviews() {
  return (
    <section className="section-pad">
      <div className="container-wide">
        <SectionHeading
          eyebrow="What People Say"
          title={
            <>
              Loved by <span className="text-gradient">late-night</span> Starkville
            </>
          }
          description="Real reviews from real customers are on the way. Tag us on Instagram to be featured here."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {reviews.map((r, i) => (
            <Reveal key={i} delay={i} as="div">
              <figure className="flex h-full flex-col rounded-2xl border border-white/10 bg-card p-7">
                <Quote className="h-8 w-8 text-ember/40" />
                <div className="mt-4 flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star
                      key={s}
                      className="h-4 w-4 fill-gold text-gold"
                    />
                  ))}
                </div>
                <blockquote className="mt-4 flex-1 text-pretty leading-relaxed text-cream/90">
                  “{r.quote}”
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-white/10 pt-5">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-ember/15 font-display font-bold text-ember-soft">
                    {site.name.charAt(0)}
                  </span>
                  <div>
                    <p className="text-sm font-semibold">{r.name}</p>
                    <p className="text-xs text-muted-foreground">{r.handle}</p>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10 flex items-center justify-center gap-2 text-sm text-muted-foreground">
          <Instagram className="h-4 w-4 text-ember-soft" />
          Share your experience{" "}
          <a
            href={site.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-ember-soft"
          >
            @{site.instagramHandle}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
