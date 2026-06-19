import type { Metadata } from "next";
import { Flame, Heart, Sparkles, Users } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { Reveal } from "@/components/shared/reveal";
import { FoodImage } from "@/components/shared/food-image";
import { CtaBand } from "@/components/sections/cta-band";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our Story — Late-Night Food Made With Heart",
  description: `The Backwoodeats story: ${site.yearsInBusiness} years of serving ${site.city}, ${site.stateAbbr} fresh, made-to-order late-night food and real potato fries with a community-first mission.`,
  alternates: { canonical: "/about" },
};

const values = [
  {
    icon: Flame,
    title: "Food Philosophy",
    body: "Fresh over frozen, made-to-order over pre-made. Real potatoes, real ingredients, and flavors worth staying up for.",
  },
  {
    icon: Heart,
    title: "Customer Commitment",
    body: "Every DM gets a friendly reply and every plate gets our full attention. You're not a ticket number here.",
  },
  {
    icon: Users,
    title: "Community Focus",
    body: `Born in ${site.city} and built for the people who live here. We're proud to be part of the late-night routine.`,
  },
  {
    icon: Sparkles,
    title: "The Mission",
    body: "To be the most craveable, dependable late-night kitchen in town — open when you need us, every weekend.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Story"
        title={
          <>
            Real food, real people,{" "}
            <span className="text-gradient">real late</span>
          </>
        }
        description={`How a ${site.city} late-night kitchen became a local favorite, one fresh plate at a time.`}
      />

      {/* Story */}
      <section className="section-pad pt-4">
        <div className="container-wide grid gap-12 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <FoodImage
              alt="The Backwoodeats kitchen"
              tone="ember"
              className="aspect-[4/5] shadow-card"
              rounded="rounded-[2rem]"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </Reveal>
          <Reveal delay={1}>
            <span className="eyebrow mb-4">The Beginning</span>
            <h2 className="text-balance text-3xl font-bold leading-tight sm:text-4xl">
              It started with a simple idea
            </h2>
            <div className="mt-5 space-y-4 text-muted-foreground">
              <p>
                {site.city} comes alive at night — but when the cravings hit
                after most kitchens had already shut down, there was nowhere to
                turn. So {site.yearsInBusiness} years ago, Backwoodeats fired up
                the grill to fill that gap.
              </p>
              <p>
                We started small, cooking the food we love and sharing it with
                friends, neighbors, and anyone hungry past midnight. Word spread
                fast — first about the burgers and wings, then about{" "}
                <span className="font-semibold text-cream">
                  those real potato fries
                </span>{" "}
                that taste nothing like the frozen stuff.
              </p>
              <p>
                Two years later, we&apos;re still doing it the same way: fresh
                ingredients, made-to-order plates, and a quick DM away whenever
                the late-night hunger hits.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Real potato fries highlight */}
      <section className="section-pad pt-0">
        <div className="container-wide">
          <Reveal className="relative overflow-hidden rounded-[2rem] border border-ember/30 bg-ember/[0.06] p-8 text-center sm:p-14">
            <div className="pointer-events-none absolute -left-16 top-0 h-56 w-56 rounded-full bg-ember/25 blur-[90px]" />
            <span className="eyebrow mb-4 justify-center">What Makes Us Different</span>
            <h2 className="mx-auto max-w-2xl text-balance text-3xl font-bold leading-tight sm:text-4xl">
              We use{" "}
              <span className="text-gradient">real potatoes</span> — cut fresh,
              every single day
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-muted-foreground">
              No bags. No freezer. Just real potatoes, hand-cut and fried golden
              to order. It&apos;s a small detail that makes a huge difference —
              and once you taste it, there&apos;s no going back.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="section-pad pt-0">
        <div className="container-wide">
          <div className="grid gap-5 sm:grid-cols-2">
            {values.map((v, i) => {
              const Icon = v.icon;
              return (
                <Reveal key={v.title} delay={i} as="div">
                  <div className="flex h-full gap-5 rounded-2xl border border-white/10 bg-card p-7">
                    <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-ember/12 text-ember-soft">
                      <Icon className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-bold">
                        {v.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {v.body}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBand
        headline="Come taste the difference."
        sub={`Join the ${site.city} regulars who make Backwoodeats their late-night go-to. Order on Instagram tonight.`}
      />
    </>
  );
}
