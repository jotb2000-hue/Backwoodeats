import {
  Clock,
  Flame,
  HeartHandshake,
  Leaf,
  Moon,
  Zap,
} from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";

const reasons = [
  {
    icon: Leaf,
    title: "Fresh Ingredients",
    body: "We build every plate from fresh ingredients — no shortcuts, no day-old prep.",
  },
  {
    icon: Flame,
    title: "Real Potato Fries",
    body: "Our fries start as real potatoes, hand-cut and fried fresh. Never frozen, never from a bag.",
    highlight: true,
  },
  {
    icon: HeartHandshake,
    title: "Local Favorite",
    body: `Two years of feeding ${"Starkville"} late into the night — and we're just getting started.`,
  },
  {
    icon: Zap,
    title: "Made Fresh",
    body: "Cooked to order and served hot, the way late-night food should be.",
  },
  {
    icon: Moon,
    title: "Late-Night Availability",
    body: "Open when the kitchen lights everywhere else have gone dark — Thu–Sat, 8PM–2AM.",
  },
  {
    icon: Clock,
    title: "Fast Service",
    body: "Quick, friendly turnaround so your food is ready for pickup when you are.",
  },
];

export function WhyChoose() {
  return (
    <section className="section-pad bg-charcoal-deep/40">
      <div className="container-wide">
        <SectionHeading
          eyebrow="Why Backwoodeats"
          title={
            <>
              Built different, <span className="text-gradient">made fresh</span>
            </>
          }
          description="A late-night kitchen that treats every order like it matters — because around here, it does."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((r, i) => {
            const Icon = r.icon;
            return (
              <Reveal key={r.title} delay={i} as="div">
                <div
                  className={`group h-full rounded-2xl border p-7 transition-all duration-300 hover:-translate-y-1 ${
                    r.highlight
                      ? "border-ember/40 bg-ember/[0.06] shadow-glow"
                      : "border-white/10 bg-card hover:border-white/20"
                  }`}
                >
                  <div
                    className={`mb-5 grid h-12 w-12 place-items-center rounded-xl transition-transform duration-300 group-hover:scale-110 ${
                      r.highlight
                        ? "bg-ember-gradient text-charcoal-deep"
                        : "bg-ember/12 text-ember-soft"
                    }`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-display text-xl font-bold">{r.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                    {r.body}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
