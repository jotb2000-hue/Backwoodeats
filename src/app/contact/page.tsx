import type { Metadata } from "next";
import { Clock, Instagram, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { Reveal } from "@/components/shared/reveal";
import { ContactForm } from "./contact-form";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact & Location — Get In Touch",
  description: `Contact Backwoodeats in ${site.city}, ${site.stateAbbr}. Order by Instagram DM, call ${site.phone}, or send us a message. Open ${site.hours.days}, ${site.hours.time}.`,
  alternates: { canonical: "/contact" },
};

const mapsQuery = encodeURIComponent(
  `${site.city}, ${site.state} ${site.address.postalCode}`,
);

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Get In Touch"
        title={
          <>
            Let&apos;s get you{" "}
            <span className="text-gradient">fed</span>
          </>
        }
        description="Questions, catering, or just hungry? Reach us however works best for you — Instagram is fastest."
      />

      <section className="section-pad pt-4">
        <div className="container-wide grid gap-10 lg:grid-cols-2">
          {/* Contact details */}
          <div className="space-y-4">
            <Reveal>
              <a
                href={site.orderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 rounded-2xl border border-ember/30 bg-ember/[0.06] p-6 transition-colors hover:bg-ember/[0.1]"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-ember-gradient text-charcoal-deep">
                  <Instagram className="h-6 w-6" />
                </span>
                <span>
                  <span className="block text-xs uppercase tracking-wider text-gold">
                    Order &amp; Message (fastest)
                  </span>
                  <span className="font-display text-lg font-bold">
                    @{site.instagramHandle}
                  </span>
                </span>
              </a>
            </Reveal>

            <Reveal delay={1}>
              <a
                href={site.phoneHref}
                className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-card p-6 transition-colors hover:border-white/20"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-ember/12 text-ember-soft">
                  <Phone className="h-6 w-6" />
                </span>
                <span>
                  <span className="block text-xs uppercase tracking-wider text-gold">
                    Call Us
                  </span>
                  <span className="font-display text-lg font-bold">
                    {site.phone}
                  </span>
                </span>
              </a>
            </Reveal>

            <Reveal delay={2}>
              <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-card p-6">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-ember/12 text-ember-soft">
                  <Clock className="h-6 w-6" />
                </span>
                <span>
                  <span className="block text-xs uppercase tracking-wider text-gold">
                    Hours
                  </span>
                  <span className="font-display text-lg font-bold">
                    {site.hours.days}
                  </span>
                  <span className="block text-sm text-muted-foreground">
                    {site.hours.time}
                  </span>
                </span>
              </div>
            </Reveal>

            <Reveal delay={3}>
              <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-card p-6">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-ember/12 text-ember-soft">
                  <MapPin className="h-6 w-6" />
                </span>
                <span>
                  <span className="block text-xs uppercase tracking-wider text-gold">
                    Location
                  </span>
                  <span className="font-display text-lg font-bold">
                    {site.city}, {site.state}
                  </span>
                  <span className="block text-sm text-muted-foreground">
                    Pickup details shared when you order.
                  </span>
                </span>
              </div>
            </Reveal>
          </div>

          {/* Form */}
          <Reveal delay={1}>
            <div className="rounded-2xl border border-white/10 bg-card p-6 sm:p-8">
              <h2 className="font-display text-2xl font-bold">Send a message</h2>
              <p className="mt-1.5 text-sm text-muted-foreground">
                We&apos;ll point you to Instagram to finish — it&apos;s how we
                keep orders quick.
              </p>
              <div className="mt-6">
                <ContactForm />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Map */}
      <section className="pb-20">
        <div className="container-wide">
          <Reveal className="overflow-hidden rounded-2xl border border-white/10">
            <iframe
              title={`Map of ${site.city}, ${site.state}`}
              src={`https://www.google.com/maps?q=${mapsQuery}&output=embed`}
              width="100%"
              height="420"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block w-full grayscale-[0.2]"
              style={{ border: 0 }}
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}
