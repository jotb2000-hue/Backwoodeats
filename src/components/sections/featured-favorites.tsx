import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { FoodImage } from "@/components/shared/food-image";
import { Badge } from "@/components/ui/badge";
import { featured } from "@/lib/menu";

export function FeaturedFavorites() {
  return (
    <section className="section-pad">
      <div className="container-wide">
        <SectionHeading
          eyebrow="Featured Favorites"
          title={
            <>
              The plates {" "}
              <span className="text-gradient">Starkville keeps</span> coming back for
            </>
          }
          description="Every order is made fresh when you ask for it — built on real ingredients and our hand-cut, real potato fries."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((cat, i) => (
            <Reveal key={cat.slug} delay={i} as="div">
              <Link
                href={`/menu#${cat.slug}`}
                className="group block h-full overflow-hidden rounded-2xl border border-white/10 bg-card shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:border-ember/40 hover:shadow-glow"
              >
                <div className="relative">
                  <FoodImage
                    alt={cat.name}
                    tone={cat.tone}
                    rounded="rounded-none"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <Badge
                    variant="solid"
                    className="absolute right-3 top-3 z-10 shadow"
                  >
                    {cat.badge}
                  </Badge>
                </div>
                <div className="flex items-start justify-between gap-3 p-6">
                  <div>
                    <h3 className="font-display text-xl font-bold">{cat.name}</h3>
                    <p className="mt-1.5 text-sm text-muted-foreground">
                      {cat.description}
                    </p>
                  </div>
                  <span className="mt-1 grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/15 text-cream transition-all duration-300 group-hover:border-ember/60 group-hover:bg-ember/15 group-hover:text-ember-soft">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}

          {/* CTA tile completing the grid */}
          <Reveal delay={featured.length} as="div">
            <Link
              href="/menu"
              className="group flex h-full min-h-[18rem] flex-col items-center justify-center rounded-2xl border border-dashed border-white/15 bg-char-grain p-8 text-center transition-all duration-300 hover:border-ember/50"
            >
              <span className="font-display text-2xl font-bold text-gradient">
                See the full menu
              </span>
              <p className="mt-2 max-w-xs text-sm text-muted-foreground">
                Burgers, wings, loaded fries, alfredo, quesadillas, sides & more.
              </p>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-cream group-hover:text-ember-soft">
                Explore menu <ArrowUpRight className="h-4 w-4" />
              </span>
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
