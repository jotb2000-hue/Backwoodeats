import { Clock, Instagram, MapPin } from "lucide-react";
import { Reveal } from "@/components/shared/reveal";
import { buttonVariants } from "@/components/ui/button";
import { ORDER_CTA, site } from "@/lib/site";

const DAYS = [
  { day: "Sunday", open: false },
  { day: "Monday", open: false },
  { day: "Tuesday", open: false },
  { day: "Wednesday", open: false },
  { day: "Thursday", open: true },
  { day: "Friday", open: true },
  { day: "Saturday", open: true },
];

export function HoursBanner() {
  return (
    <section className="section-pad">
      <div className="container-wide">
        <Reveal className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-charcoal-soft">
          <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-ember/20 blur-[90px]" />
          <div className="grid gap-10 p-8 sm:p-12 lg:grid-cols-2 lg:items-center">
            <div>
              <span className="eyebrow mb-4">
                <Clock className="h-4 w-4" /> Business Hours
              </span>
              <h2 className="text-balance text-3xl font-bold leading-tight sm:text-4xl">
                Open <span className="text-gradient">late</span>, three nights a
                week
              </h2>
              <p className="mt-4 max-w-md text-muted-foreground">
                We fire up the kitchen Thursday through Saturday and keep it
                going until 2AM — so you&apos;re covered long after everywhere
                else closes.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a
                  href={site.orderUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonVariants({ variant: "primary", size: "lg" })}
                >
                  <Instagram className="h-5 w-5" />
                  {ORDER_CTA}
                </a>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4 text-ember-soft" />
                  {site.city}, {site.state}
                </span>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-charcoal-deep/60 p-5">
              <ul className="divide-y divide-white/[0.06]">
                {DAYS.map((d) => (
                  <li
                    key={d.day}
                    className="flex items-center justify-between py-3"
                  >
                    <span
                      className={
                        d.open ? "font-semibold text-cream" : "text-muted-foreground"
                      }
                    >
                      {d.day}
                    </span>
                    {d.open ? (
                      <span className="inline-flex items-center gap-2 font-semibold text-ember-soft">
                        <span className="h-2 w-2 rounded-full bg-ember" />
                        8:00 PM – 2:00 AM
                      </span>
                    ) : (
                      <span className="text-sm text-muted-foreground/70">
                        Closed
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
