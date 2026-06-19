import type { Metadata } from "next";
import { Flame, Sparkles } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { FoodImage } from "@/components/shared/food-image";
import { Badge } from "@/components/ui/badge";
import { CtaBand } from "@/components/sections/cta-band";
import { MenuCategoryNav } from "./category-nav";
import { menu } from "@/lib/menu";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Menu — Burgers, Wings, Loaded Fries & More",
  description: `Explore the Backwoodeats menu in ${site.city}, ${site.stateAbbr}: premium burgers, crispy wings, signature loaded fries, creamy chicken alfredo, loaded quesadillas, and real potato fresh-cut fries. Order on Instagram.`,
  alternates: { canonical: "/menu" },
};

export default function MenuPage() {
  return (
    <>
      <PageHero
        eyebrow="The Menu"
        title={
          <>
            Made fresh, served{" "}
            <span className="text-gradient">hot &amp; late</span>
          </>
        }
        description="Real ingredients, real potato fries, and bold flavors. Prices are confirmed when you order — just send us a DM on Instagram."
      />

      <MenuCategoryNav />

      <div className="container-wide">
        {menu.map((category, ci) => (
          <section
            key={category.slug}
            id={category.slug}
            className="scroll-mt-28 border-t border-white/10 py-16 first:border-t-0 sm:py-20"
          >
            <SectionHeading
              align="left"
              eyebrow={`0${ci + 1} — ${category.name}`}
              title={category.name}
              description={category.blurb}
              className="max-w-3xl"
            />

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {category.items.map((item, i) => (
                <Reveal key={item.name} delay={i} as="div">
                  <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-card shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:border-ember/40">
                    <div className="relative">
                      <FoodImage
                        alt={item.name}
                        tone={item.tone}
                        src={item.image}
                        rounded="rounded-none"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      />
                      <div className="absolute left-3 top-3 z-10 flex flex-wrap gap-2">
                        {item.popular && (
                          <Badge variant="popular">
                            <Flame className="h-3 w-3" /> Popular
                          </Badge>
                        )}
                        {item.signature && (
                          <Badge variant="signature">
                            <Sparkles className="h-3 w-3" /> Signature
                          </Badge>
                        )}
                      </div>
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="font-display text-lg font-bold leading-snug">
                          {item.name}
                        </h3>
                        <span
                          className="shrink-0 font-display text-lg font-bold text-ember-soft"
                          title="Pricing confirmed at order"
                        >
                          {item.price}
                        </span>
                      </div>
                      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </section>
        ))}
      </div>

      <div className="container-wide">
        <p className="rounded-2xl border border-white/10 bg-charcoal-soft/60 p-5 text-center text-sm text-muted-foreground">
          <span className="font-semibold text-cream">$ = market price.</span>{" "}
          Current pricing is confirmed instantly when you message us on
          Instagram. Menu items and availability may vary by night.
        </p>
      </div>

      <CtaBand
        headline="See something you want?"
        sub="Lock in your order in under a minute — send us a DM on Instagram and we'll get it going."
      />
    </>
  );
}
