import Link from "next/link";
import { Instagram, MapPin, UtensilsCrossed } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { buttonVariants } from "@/components/ui/button";
import { ORDER_CTA, site } from "@/lib/site";

const steps = [
  {
    icon: UtensilsCrossed,
    step: "01",
    title: "Browse the Menu",
    body: "Pick your burgers, wings, loaded fries, alfredo, quesadillas and sides.",
  },
  {
    icon: Instagram,
    step: "02",
    title: "Send an Instagram DM",
    body: "Message us your order on Instagram — it's the fastest way to lock it in.",
  },
  {
    icon: MapPin,
    step: "03",
    title: "Pickup & Enjoy",
    body: "We'll confirm and have it hot and ready for pickup. Then dig in.",
  },
];

export function HowItWorks() {
  return (
    <section className="section-pad">
      <div className="container-wide">
        <SectionHeading
          eyebrow="How It Works"
          title={
            <>
              Three steps to <span className="text-gradient">good food</span>
            </>
          }
          description="No apps, no accounts, no hassle. Ordering takes less than a minute."
        />

        <div className="relative mt-14 grid gap-5 md:grid-cols-3">
          {/* connecting line on desktop */}
          <div className="pointer-events-none absolute left-0 right-0 top-[3.25rem] hidden h-px bg-gradient-to-r from-transparent via-white/15 to-transparent md:block" />
          {steps.map((s, i) => {
            const Icon = s.icon;
            return (
              <Reveal key={s.step} delay={i} as="div">
                <div className="relative h-full rounded-2xl border border-white/10 bg-card p-8 text-center">
                  <div className="mx-auto mb-5 grid h-14 w-14 place-items-center rounded-2xl bg-ember-gradient text-charcoal-deep shadow-glow">
                    <Icon className="h-7 w-7" />
                  </div>
                  <span className="font-display text-sm font-bold tracking-widest text-gold">
                    STEP {s.step}
                  </span>
                  <h3 className="mt-1 font-display text-xl font-bold">
                    {s.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                    {s.body}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-10 flex justify-center">
          <a
            href={site.orderUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({ variant: "primary", size: "lg" })}
          >
            <Instagram className="h-5 w-5" />
            {ORDER_CTA}
          </a>
        </Reveal>
        <p className="mt-4 text-center text-sm text-muted-foreground">
          Prefer to call?{" "}
          <Link href={site.phoneHref} className="font-semibold text-ember-soft">
            {site.phone}
          </Link>
        </p>
      </div>
    </section>
  );
}
